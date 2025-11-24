/**
 * Migration script to add billing fields to existing workspaces
 *
 * This script adds the following fields to all workspaces:
 * - plan: "trial"
 * - trialEndsAt: 7 days from now
 * - stripe: null
 *
 * Run with: npx ts-node scripts/migrate-workspaces.ts
 */

import * as admin from 'firebase-admin'

// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
    })
  })
}

const db = admin.firestore()

async function migrateWorkspaces() {
  try {
    console.log('Starting workspace migration...')

    // Get all workspaces
    const workspacesSnapshot = await db.collection('workspaces').get()
    console.log(`Found ${workspacesSnapshot.size} workspaces`)

    let migratedCount = 0
    let skippedCount = 0

    // Set trial end date to 7 days from now for all existing workspaces
    const trialEndsAt = new Date()
    trialEndsAt.setDate(trialEndsAt.getDate() + 7)
    const trialEndsAtISO = trialEndsAt.toISOString()

    // Process in batches
    const batch = db.batch()

    for (const doc of workspacesSnapshot.docs) {
      const data = doc.data()

      // Skip if already has billing fields
      if (data.plan) {
        console.log(`Skipping workspace ${doc.id} - already has plan field`)
        skippedCount++
        continue
      }

      // Add billing fields
      batch.update(doc.ref, {
        plan: 'trial',
        trialEndsAt: trialEndsAtISO,
        stripe: null,
        updatedAt: new Date().toISOString()
      })

      migratedCount++
      console.log(`✓ Queued workspace ${doc.id} for migration`)
    }

    // Commit the batch
    if (migratedCount > 0) {
      await batch.commit()
      console.log(`\n✅ Successfully migrated ${migratedCount} workspaces`)
    }

    if (skippedCount > 0) {
      console.log(`⏭️  Skipped ${skippedCount} workspaces (already migrated)`)
    }

    console.log(`\nMigration complete!`)
    console.log(`Trial end date set to: ${trialEndsAtISO}`)

    process.exit(0)
  } catch (error) {
    console.error('Migration failed:', error)
    process.exit(1)
  }
}

// Run migration
migrateWorkspaces()
