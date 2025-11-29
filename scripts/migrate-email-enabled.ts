/**
 * Migration script: Copy email.enabled from users to memberships
 *
 * Run with: npx tsx scripts/migrate-email-enabled.ts
 *
 * This script:
 * 1. Fetches all users with notifications.email.enabled set
 * 2. For each user, updates their memberships with emailEnabled field
 * 3. Uses batched writes (max 500 per batch)
 */

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env.local') })

const { db } = require('../lib/firebase-admin')

async function migrateEmailEnabled() {
  console.log('[Migration] Starting emailEnabled migration...\n')

  // Stats
  let usersProcessed = 0
  let membershipsUpdated = 0
  let errors: string[] = []

  try {
    // Get all users
    const usersSnap = await db.collection('users').get()
    console.log(`[Migration] Found ${usersSnap.size} users\n`)

    // Process in batches
    const BATCH_SIZE = 500
    let batch = db.batch()
    let batchCount = 0

    for (const userDoc of usersSnap.docs) {
      const userData = userDoc.data()
      const userId = userDoc.id

      // Get emailEnabled value (default to true if not set)
      const emailEnabled = userData.notifications?.email?.enabled ?? true

      // Get all memberships for this user
      const membershipsSnap = await db
        .collection('memberships')
        .where('userId', '==', userId)
        .get()

      if (membershipsSnap.empty) {
        continue
      }

      for (const membershipDoc of membershipsSnap.docs) {
        const currentData = membershipDoc.data()

        // Skip if already set to same value
        if (currentData.emailEnabled === emailEnabled) {
          continue
        }

        batch.update(membershipDoc.ref, { emailEnabled })
        batchCount++
        membershipsUpdated++

        // Commit batch if full
        if (batchCount >= BATCH_SIZE) {
          await batch.commit()
          console.log(`[Migration] Committed batch of ${batchCount} updates`)
          batch = db.batch()
          batchCount = 0
        }
      }

      usersProcessed++

      // Progress log every 100 users
      if (usersProcessed % 100 === 0) {
        console.log(`[Migration] Processed ${usersProcessed}/${usersSnap.size} users...`)
      }
    }

    // Commit remaining
    if (batchCount > 0) {
      await batch.commit()
      console.log(`[Migration] Committed final batch of ${batchCount} updates`)
    }

    console.log('\n' + '='.repeat(50))
    console.log('[Migration] COMPLETE')
    console.log('='.repeat(50))
    console.log(`Users processed: ${usersProcessed}`)
    console.log(`Memberships updated: ${membershipsUpdated}`)
    if (errors.length > 0) {
      console.log(`Errors: ${errors.length}`)
      errors.forEach(e => console.log(`  - ${e}`))
    }

  } catch (error: any) {
    console.error('\n[Migration] FAILED:', error.message)
    process.exit(1)
  }
}

migrateEmailEnabled()
  .then(() => {
    console.log('\n[Migration] Script finished')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n[Migration] Script failed:', error)
    process.exit(1)
  })
