/**
 * Migration Script: Add email field to memberships collection
 *
 * This script reads all memberships, fetches the user's email from the users collection,
 * and adds it to the membership document.
 *
 * Run with: npx tsx scripts/migrate-membership-emails.ts
 */

// Load env BEFORE any other imports
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env.local') })

// Now import firebase
const { db } = require('../lib/firebase-admin')

async function migrateMembershipEmails() {
  console.log('[Migration] Starting email migration for memberships...')

  const membershipsSnapshot = await db.collection('memberships').get()
  console.log(`[Migration] Found ${membershipsSnapshot.docs.length} memberships`)

  let updated = 0
  let skipped = 0
  let errors = 0

  // Process in batches of 500 (Firestore batch limit)
  const BATCH_SIZE = 500
  let batch = db.batch()
  let batchCount = 0

  for (const membershipDoc of membershipsSnapshot.docs) {
    const membership = membershipDoc.data()
    const userId = membership.userId

    // Skip if already has email
    if (membership.email) {
      skipped++
      continue
    }

    try {
      // Fetch user's email
      const userDoc = await db.collection('users').doc(userId).get()

      if (!userDoc.exists) {
        console.log(`[Migration] User ${userId} not found, skipping`)
        skipped++
        continue
      }

      const userData = userDoc.data()
      const email = userData?.email

      if (!email) {
        console.log(`[Migration] User ${userId} has no email, skipping`)
        skipped++
        continue
      }

      // Add email to membership
      batch.update(membershipDoc.ref, { email })
      batchCount++
      updated++

      // Commit batch when full
      if (batchCount >= BATCH_SIZE) {
        await batch.commit()
        console.log(`[Migration] Committed batch of ${batchCount} updates`)
        batch = db.batch()
        batchCount = 0
      }
    } catch (error) {
      console.error(`[Migration] Error processing membership ${membershipDoc.id}:`, error)
      errors++
    }
  }

  // Commit remaining updates
  if (batchCount > 0) {
    await batch.commit()
    console.log(`[Migration] Committed final batch of ${batchCount} updates`)
  }

  console.log('\n[Migration] Complete!')
  console.log(`  Updated: ${updated}`)
  console.log(`  Skipped: ${skipped}`)
  console.log(`  Errors: ${errors}`)
}

// Run migration
migrateMembershipEmails()
  .then(() => {
    console.log('[Migration] Script finished')
    process.exit(0)
  })
  .catch((error) => {
    console.error('[Migration] Script failed:', error)
    process.exit(1)
  })
