/**
 * Slack notification utility for webhook events
 * Sends formatted messages to Slack for monitoring and debugging
 */

interface SlackWebhookPayload {
  text?: string
  blocks?: Array<{
    type: string
    text?: {
      type: string
      text: string
      emoji?: boolean
    }
    fields?: Array<{
      type: string
      text: string
    }>
  }>
}

interface WebhookEventData {
  eventType: string
  workspaceId?: string
  userId?: string
  customerId?: string
  subscriptionId?: string
  sessionId?: string
  amount?: number
  currency?: string
  status?: string
  error?: string
  metadata?: Record<string, any>
}

const SLACK_WEBHOOK_URL = process.env.SLACK_SUPPORT_URL

/**
 * Send a Slack notification for webhook events
 */
export async function sendSlackWebhookNotification(data: WebhookEventData): Promise<void> {
  if (!SLACK_WEBHOOK_URL) {
    console.log('[Slack] No webhook URL configured, skipping notification')
    return
  }

  try {
    const emoji = getEventEmoji(data.eventType, data.error)
    const color = getEventColor(data.eventType, data.error)
    const timestamp = new Date().toISOString()

    const blocks: any[] = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: `${emoji} Stripe Webhook: ${data.eventType}`,
          emoji: true
        }
      }
    ]

    // Add main event details
    const fields: any[] = []

    if (data.workspaceId) {
      fields.push({
        type: 'mrkdwn',
        text: `*Workspace:*\n\`${data.workspaceId}\``
      })
    }

    if (data.userId) {
      fields.push({
        type: 'mrkdwn',
        text: `*User:*\n\`${data.userId}\``
      })
    }

    if (data.customerId) {
      fields.push({
        type: 'mrkdwn',
        text: `*Customer:*\n\`${data.customerId}\``
      })
    }

    if (data.subscriptionId) {
      fields.push({
        type: 'mrkdwn',
        text: `*Subscription:*\n\`${data.subscriptionId}\``
      })
    }

    if (data.sessionId) {
      fields.push({
        type: 'mrkdwn',
        text: `*Session:*\n\`${data.sessionId}\``
      })
    }

    if (data.amount && data.currency) {
      fields.push({
        type: 'mrkdwn',
        text: `*Amount:*\n${formatAmount(data.amount, data.currency)}`
      })
    }

    if (data.status) {
      fields.push({
        type: 'mrkdwn',
        text: `*Status:*\n\`${data.status}\``
      })
    }

    if (fields.length > 0) {
      blocks.push({
        type: 'section',
        fields: fields
      })
    }

    // Add metadata if present
    if (data.metadata && Object.keys(data.metadata).length > 0) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Metadata:*\n\`\`\`${JSON.stringify(data.metadata, null, 2)}\`\`\``
        }
      })
    }

    // Add error if present
    if (data.error) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Error:* ${data.error}`
        }
      })
    }

    // Add timestamp
    blocks.push({
      type: 'context',
      elements: [
        {
          type: 'mrkdwn',
          text: `Timestamp: ${timestamp}`
        }
      ]
    })

    // Add divider
    blocks.push({
      type: 'divider'
    })

    const payload: SlackWebhookPayload = {
      blocks,
      text: `Stripe ${data.eventType} event ${data.error ? 'failed' : 'received'}`
    }

    const response = await fetch(SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      console.error('[Slack] Failed to send notification:', response.status, response.statusText)
    } else {
      console.log('[Slack] Notification sent successfully for event:', data.eventType)
    }
  } catch (error) {
    console.error('[Slack] Error sending notification:', error)
  }
}

/**
 * Get emoji based on event type and error status
 */
function getEventEmoji(eventType: string, hasError?: string): string {
  if (hasError) return '❌'

  switch (eventType) {
    case 'checkout.session.completed':
      return '✅'
    case 'customer.subscription.updated':
      return '🔄'
    case 'customer.subscription.deleted':
      return '🚫'
    case 'invoice.payment_succeeded':
      return '💰'
    case 'invoice.payment_failed':
      return '⚠️'
    default:
      return '📝'
  }
}

/**
 * Get color based on event type and error status
 */
function getEventColor(eventType: string, hasError?: string): string {
  if (hasError) return '#ff0000'

  switch (eventType) {
    case 'checkout.session.completed':
    case 'invoice.payment_succeeded':
      return '#00ff00'
    case 'customer.subscription.deleted':
    case 'invoice.payment_failed':
      return '#ff9900'
    default:
      return '#0099ff'
  }
}

/**
 * Format amount with currency
 */
function formatAmount(amount: number, currency: string): string {
  // Stripe amounts are in cents for most currencies
  const amountInDollars = amount / 100
  return `${currency.toUpperCase()} ${amountInDollars.toFixed(2)}`
}

// ============================================================================
// Setup Failure Notifications
// ============================================================================

export interface SetupFailureData {
  userId: string
  email: string | null
  step: 'user_creation' | 'workspace_creation' | 'validation'
  error: string
  attempts: number
  timestamp: string
  userAgent?: string
}

/**
 * Send a Slack notification for user setup failures
 *
 * This is called when a new user's setup fails after all retry attempts.
 * It alerts the team so they can investigate and potentially help the user.
 */
export async function sendSetupFailureNotification(data: SetupFailureData): Promise<void> {
  if (!SLACK_WEBHOOK_URL) {
    console.log('[Slack] No webhook URL configured, skipping setup failure notification')
    return
  }

  try {
    const stepLabels: Record<string, string> = {
      user_creation: 'User Document Creation',
      workspace_creation: 'Workspace Creation',
      validation: 'Setup Validation'
    }

    const blocks: any[] = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '🚨 User Setup Failed',
          emoji: true
        }
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `A new user's setup failed after *${data.attempts}* attempts. Please investigate.`
        }
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*User ID:*\n\`${data.userId}\``
          },
          {
            type: 'mrkdwn',
            text: `*Email:*\n${data.email || 'Not available'}`
          },
          {
            type: 'mrkdwn',
            text: `*Failed Step:*\n${stepLabels[data.step] || data.step}`
          },
          {
            type: 'mrkdwn',
            text: `*Attempts:*\n${data.attempts}`
          }
        ]
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Error:*\n\`\`\`${data.error}\`\`\``
        }
      }
    ]

    // Add user agent if available
    if (data.userAgent) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*User Agent:*\n\`${data.userAgent}\``
        }
      })
    }

    // Add timestamp
    blocks.push({
      type: 'context',
      elements: [
        {
          type: 'mrkdwn',
          text: `Timestamp: ${data.timestamp}`
        }
      ]
    })

    // Add divider
    blocks.push({
      type: 'divider'
    })

    const payload: SlackWebhookPayload = {
      blocks,
      text: `User setup failed for ${data.email || data.userId}`
    }

    const response = await fetch(SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      console.error('[Slack] Failed to send setup failure notification:', response.status, response.statusText)
    } else {
      console.log('[Slack] Setup failure notification sent successfully for user:', data.userId)
    }
  } catch (error) {
    console.error('[Slack] Error sending setup failure notification:', error)
  }
}