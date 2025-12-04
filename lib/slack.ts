/**
 * Format error notification for Slack
 */
export function formatErrorMessage(data: {
  endpoint: string
  errorMessage: string
  errorStack?: string
  requestBody?: any
  statusCode?: number
  timestamp?: string
}): any {
  const blocks: any[] = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🚨 Email API Error",
      },
    },
    {
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Endpoint:*\n\`${data.endpoint}\``,
        },
        {
          type: "mrkdwn",
          text: `*Status Code:*\n${data.statusCode || 'N/A'}`,
        },
      ],
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*Error Message:*\n\`\`\`${data.errorMessage}\`\`\``,
      },
    },
  ]

  // Add error stack if available
  if (data.errorStack) {
    const truncatedStack = data.errorStack.substring(0, 500)
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*Stack Trace:*\n\`\`\`${truncatedStack}${data.errorStack.length > 500 ? '...' : ''}\`\`\``,
      },
    })
  }

  // Add request body if available (sanitized)
  if (data.requestBody) {
    const sanitized = JSON.stringify(data.requestBody, null, 2).substring(0, 300)
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*Request Body:*\n\`\`\`${sanitized}${JSON.stringify(data.requestBody).length > 300 ? '...' : ''}\`\`\``,
      },
    })
  }

  blocks.push({
    type: "context",
    elements: [
      {
        type: "mrkdwn",
        text: `Timestamp: ${data.timestamp || new Date().toISOString()}`,
      },
    ],
  })

  return { blocks }
}

/**
 * Send error notification to Slack support channel
 */
export async function notifyErrorToSlack(data: {
  endpoint: string
  error: any
  requestBody?: any
  statusCode?: number
}): Promise<void> {
  try {
    const webhookUrl = process.env.SLACK_SUPPORT_URL

    if (!webhookUrl) {
      console.error('[slack] SLACK_SUPPORT_URL not configured, skipping error notification')
      return
    }

    const errorMessage = data.error?.message || String(data.error)
    const errorStack = data.error?.stack

    const slackMessage = formatErrorMessage({
      endpoint: data.endpoint,
      errorMessage,
      errorStack,
      requestBody: data.requestBody,
      statusCode: data.statusCode,
      timestamp: new Date().toISOString(),
    })

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(slackMessage),
    })

    if (!response.ok) {
      console.error('[slack] Failed to send error notification:', response.status)
    }
  } catch (err) {
    // Don't throw errors from error notification to avoid cascading failures
    console.error('[slack] Error sending error notification:', err)
  }
}

/**
 * Format Slack message with blocks for better readability
 */
export function formatSlackMessage(type: "support" | "feedback", data: any): any {
  const isAnonymous = data.metadata.user.uid === "anonymous"
  const userDisplay = isAnonymous
    ? `Anonymous User${data.metadata.user.email ? ` (${data.metadata.user.email})` : " (from auth screen)"}`
    : `${data.metadata.user.displayName || "Unknown"} (${data.metadata.user.email || "No email"})`

  if (type === "support") {
    const categoryLabels: Record<string, string> = {
      bug_report: "🐛 Bug Report",
      feature_request: "✨ Feature Request",
      general_question: "❓ General Question",
      account_issue: "👤 Account Issue",
      technical_support: "🔧 Technical Support",
    }

    const categoryLabel = categoryLabels[data.category] || data.category

    const blocks: any[] = [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: `New Support Request: ${categoryLabel}`,
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*User:* ${userDisplay}`,
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Message:*\n${data.message}`,
        },
      },
    ]

    // Add workspace info if not anonymous
    if (!isAnonymous && data.metadata.workspace.name) {
      blocks.push({
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Workspace:*\n${data.metadata.workspace.name}`,
          },
          {
            type: "mrkdwn",
            text: `*Role:*\n${data.metadata.workspace.role || "N/A"}`,
          },
        ],
      })
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Workspace ID:* ${data.metadata.workspace.id || "N/A"}`,
        },
      })
    }

    // Technical details
    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Extension Version:*\n${data.metadata.extension.version}`,
        },
        {
          type: "mrkdwn",
          text: `*Platform:*\n${data.metadata.system.platform}`,
        },
      ],
    })

    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Browser:*\n${data.metadata.browser.language}`,
        },
        {
          type: "mrkdwn",
          text: `*Screen:*\n${data.metadata.browser.screenResolution}`,
        },
      ],
    })

    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Timezone:*\n${data.metadata.system.timezone}`,
        },
        {
          type: "mrkdwn",
          text: `*URL:*\n${data.metadata.context.currentURL.substring(0, 50)}${data.metadata.context.currentURL.length > 50 ? '...' : ''}`,
        },
      ],
    })

    // User agent (truncated)
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User Agent:*\n\`${data.metadata.browser.userAgent.substring(0, 100)}${data.metadata.browser.userAgent.length > 100 ? '...' : ''}\``,
      },
    })

    blocks.push({
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `Request ID: ${data.requestId} | User ID: ${data.metadata.user.uid}`,
        },
      ],
    })

    return { blocks }
  } else {
    // Feedback
    const blocks: any[] = [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: "💬 New Feedback",
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*User:* ${userDisplay}`,
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Feedback:*\n${data.message}`,
        },
      },
    ]

    // Add workspace info if not anonymous
    if (!isAnonymous && data.metadata.workspace.name) {
      blocks.push({
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Workspace:*\n${data.metadata.workspace.name}`,
          },
          {
            type: "mrkdwn",
            text: `*Role:*\n${data.metadata.workspace.role || "N/A"}`,
          },
        ],
      })
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Workspace ID:* ${data.metadata.workspace.id || "N/A"}`,
        },
      })
    }

    // Technical details
    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Extension Version:*\n${data.metadata.extension.version}`,
        },
        {
          type: "mrkdwn",
          text: `*Platform:*\n${data.metadata.system.platform}`,
        },
      ],
    })

    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Browser:*\n${data.metadata.browser.language}`,
        },
        {
          type: "mrkdwn",
          text: `*Screen:*\n${data.metadata.browser.screenResolution}`,
        },
      ],
    })

    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Timezone:*\n${data.metadata.system.timezone}`,
        },
        {
          type: "mrkdwn",
          text: `*URL:*\n${data.metadata.context.currentURL.substring(0, 50)}${data.metadata.context.currentURL.length > 50 ? '...' : ''}`,
        },
      ],
    })

    // User agent (truncated)
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User Agent:*\n\`${data.metadata.browser.userAgent.substring(0, 100)}${data.metadata.browser.userAgent.length > 100 ? '...' : ''}\``,
      },
    })

    blocks.push({
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `Feedback ID: ${data.feedbackId} | User ID: ${data.metadata.user.uid}`,
        },
      ],
    })

    return { blocks }
  }
}

/**
 * Format uninstall notification for Slack
 */
export function formatUninstallMessage(data: {
  uid: string | null
  email: string | null
  name: string | null
  workspaceId: string | null
  workspaceName: string | null
  role: string | null
}): any {
  const isAnonymous = !data.uid || data.uid === ''
  const userDisplay = isAnonymous
    ? 'Anonymous (never logged in)'
    : `${data.name || 'Unknown'} (${data.email || 'No email'})`

  const blocks: any[] = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🚫 Extension Uninstalled",
      },
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User:* ${userDisplay}`,
      },
    },
  ]

  if (!isAnonymous) {
    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Workspace:*\n${data.workspaceName || 'N/A'}`,
        },
        {
          type: "mrkdwn",
          text: `*Role:*\n${data.role || 'N/A'}`,
        },
      ],
    })

    if (data.workspaceId) {
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Workspace ID:* \`${data.workspaceId}\``,
        },
      })
    }

    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User ID:* \`${data.uid}\``,
      },
    })
  }

  blocks.push({
    type: "context",
    elements: [
      {
        type: "mrkdwn",
        text: `Timestamp: ${new Date().toISOString()}`,
      },
    ],
  })

  return { blocks }
}

/**
 * Format uninstall feedback notification for Slack
 */
export function formatUninstallFeedbackMessage(data: {
  feedback: string
  uid: string | null
  email: string | null
  name: string | null
  workspaceId: string | null
  workspaceName: string | null
  role: string | null
}): any {
  const isAnonymous = !data.uid || data.uid === ''
  const userDisplay = isAnonymous
    ? 'Anonymous (never logged in)'
    : `${data.name || 'Unknown'} (${data.email || 'No email'})`

  const blocks: any[] = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "💬 Uninstall Feedback",
      },
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User:* ${userDisplay}`,
      },
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*Feedback:*\n${data.feedback}`,
      },
    },
  ]

  if (!isAnonymous) {
    blocks.push({
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Workspace:*\n${data.workspaceName || 'N/A'}`,
        },
        {
          type: "mrkdwn",
          text: `*Role:*\n${data.role || 'N/A'}`,
        },
      ],
    })

    if (data.workspaceId) {
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Workspace ID:* \`${data.workspaceId}\``,
        },
      })
    }

    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*User ID:* \`${data.uid}\``,
      },
    })
  }

  blocks.push({
    type: "context",
    elements: [
      {
        type: "mrkdwn",
        text: `Timestamp: ${new Date().toISOString()}`,
      },
    ],
  })

  return { blocks }
}
