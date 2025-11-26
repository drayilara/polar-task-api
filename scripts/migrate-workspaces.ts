/**
 * Migration script to reset ALL workspaces to 7-day trial
 *
 * This script sets the following fields on ALL workspaces:
 * - plan: "trial"
 * - trialEndsAt: 7 days from now
 * - stripe: null
 *
 * Usage:
 *   npx ts-node scripts/migrate-workspaces.ts --dry-run  # Preview changes
 *   npx ts-node scripts/migrate-workspaces.ts            # Execute migration
 */

import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') })

import admin from 'firebase-admin'

// Check for dry-run flag
const DRY_RUN = process.argv.includes('--dry-run')

// Initialize Firebase Admin
const apps = admin.apps
if (!apps || apps.length === 0) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID!,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
    })
  })
}

const db = admin.firestore()

async function migrateWorkspaces() {
  try {
    if (DRY_RUN) {
      console.log('🔍 DRY RUN MODE - No changes will be made\n')
    }

    console.log('Starting workspace migration...')

    // Get all workspaces
    const workspacesSnapshot = await db.collection('workspaces').get()
    console.log(`Found ${workspacesSnapshot.size} workspaces\n`)

    let migratedCount = 0

    // Set trial end date to 7 days from now for all existing workspaces
    const trialEndsAt = new Date()
    trialEndsAt.setDate(trialEndsAt.getDate() + 7)
    const trialEndsAtISO = trialEndsAt.toISOString()

    // Process in batches
    const batch = db.batch()

    for (const doc of workspacesSnapshot.docs) {
      const data = doc.data()
      const currentPlan = data.plan || 'none'
      const currentTrialEndsAt = data.trialEndsAt || 'none'

      const prefix = DRY_RUN ? '[DRY RUN] ' : ''
      console.log(`${prefix}✓ ${doc.id}`)
      console.log(`  Current: plan=${currentPlan}, trialEndsAt=${currentTrialEndsAt}`)
      console.log(`  New:     plan=trial, trialEndsAt=${trialEndsAtISO}`)

      if (!DRY_RUN) {
        batch.update(doc.ref, {
          plan: 'trial',
          trialEndsAt: trialEndsAtISO,
          stripe: null,
          updatedAt: new Date().toISOString()
        })
      }

      migratedCount++
    }

    // Commit the batch (only if not dry run)
    if (!DRY_RUN && migratedCount > 0) {
      await batch.commit()
      console.log(`\n✅ Successfully migrated ${migratedCount} workspaces`)
    } else if (DRY_RUN) {
      console.log(`\n🔍 DRY RUN: Would migrate ${migratedCount} workspaces`)
      console.log('Run without --dry-run to execute the migration')
    }

    console.log(`\nTrial end date: ${trialEndsAtISO}`)

    process.exit(0)
  } catch (error) {
    console.error('Migration failed:', error)
    process.exit(1)
  }
}

// Run migration
migrateWorkspaces()
