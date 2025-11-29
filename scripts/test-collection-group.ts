/**
 * Test script to trigger collection group index creation error
 *
 * Run with: npx tsx scripts/test-collection-group.ts
 *
 * The error message will contain a direct link to create the required index.
 */

// Load env BEFORE any other imports
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env.local') })

const { db } = require('../lib/firebase-admin')

async function testCollectionGroupQuery() {
  console.log('[Test] Running collection group query on tasks...')
  console.log('[Test] This will fail if the index does not exist.\n')

  try {
    // Use runQuery directly to get better error messages
    const query = db
      .collectionGroup('tasks')
      .where('assignees', 'array-contains', 'test-user-id')
      .limit(1)

    console.log('Query path:', query._queryOptions?.parentPath?.relativeName || 'collection group')

    const snap = await query.get()

    console.log('✅ Query succeeded!')
    console.log(`   Found ${snap.size} task(s)`)

    if (snap.size > 0) {
      console.log('\n   Sample task paths:')
      snap.docs.slice(0, 3).forEach((doc: any) => {
        console.log(`   - ${doc.ref.path}`)
      })
    }

    console.log('\n   The collection group index already exists.')
  } catch (error: any) {
    console.log('❌ Query failed\n')

    // The FAILED_PRECONDITION with code 9 means index is missing
    if (error.code === 9) {
      console.log('This is a FAILED_PRECONDITION error (code 9).')
      console.log('This typically means the collection group index is missing.')
      console.log('')
      console.log('Since Firebase Admin SDK doesn\'t always include the index link,')
      console.log('you need to create the index manually in Firebase Console:')
      console.log('')
      console.log('='.repeat(60))
      console.log('MANUAL INDEX CREATION STEPS:')
      console.log('='.repeat(60))
      console.log('1. Go to: https://console.firebase.google.com')
      console.log('2. Select project: polartask-extension')
      console.log('3. Go to: Firestore Database → Indexes')
      console.log('4. Click: "Create Index"')
      console.log('5. Select: "Collection group" (NOT "Collection")')
      console.log('6. Collection ID: tasks')
      console.log('7. Add field:')
      console.log('   - Field path: assignees')
      console.log('   - Index type: Array contains')
      console.log('8. Click "Create Index"')
      console.log('='.repeat(60))
      console.log('')
      console.log('Direct link to indexes page:')
      console.log('https://console.firebase.google.com/project/polartask-extension/firestore/indexes')
    } else {
      console.log('Unexpected error:')
      console.log('message:', error.message)
      console.log('code:', error.code)
    }
  }
}

testCollectionGroupQuery()
  .then(() => {
    console.log('\n[Test] Script finished')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n[Test] Script failed:', error)
    process.exit(1)
  })
