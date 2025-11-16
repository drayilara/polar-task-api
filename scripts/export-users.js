#!/usr/bin/env node

/**
 * Export Users to CSV Script
 *
 * This script exports all users with their workspace memberships to a CSV file.
 * Output includes: userId, email, firstName, workspaceId, workspaceName, role
 *
 * Usage: npm run export-users
 */

const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

// Load environment variables from .env.local
function loadEnvFile() {
  const envPath = path.join(__dirname, '..', '.env.local');

  if (!fs.existsSync(envPath)) {
    console.error('❌ Error: .env.local file not found');
    console.error('   Expected location:', envPath);
    process.exit(1);
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');

  lines.forEach(line => {
    // Skip empty lines and comments
    if (!line.trim() || line.trim().startsWith('#')) return;

    // Parse KEY=VALUE
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      let value = match[2].trim();

      // Remove quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      process.env[key] = value;
    }
  });
}

// Initialize Firebase Admin
function initializeFirebase() {
  if (!admin.apps.length) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          // Replace \n with actual newlines in private key
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
      });
      console.log('✅ Connected to Firebase\n');
    } catch (error) {
      console.error('❌ Firebase initialization error:', error);
      process.exit(1);
    }
  }
  return admin.firestore();
}

async function exportUsers() {
  console.log('🚀 Starting user export...\n');

  try {
    // Load environment variables
    console.log('📄 Loading environment variables...');
    loadEnvFile();

    // Verify required env vars
    if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
      console.error('❌ Error: Missing required Firebase credentials in .env.local');
      console.error('   Required: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY');
      process.exit(1);
    }
    console.log('✅ Environment variables loaded\n');

    // Initialize Firebase
    const db = initializeFirebase();

    // Fetch all users
    console.log('📥 Fetching users...');
    const usersSnapshot = await db.collection('users').get();
    const users = [];

    usersSnapshot.forEach(doc => {
      users.push({ id: doc.id, ...doc.data() });
    });

    console.log(`✅ Found ${users.length} users\n`);

    // Prepare CSV rows
    const csvRows = [];
    csvRows.push(['userId', 'email', 'firstName', 'workspaceId', 'workspaceName', 'role'].join(','));

    let totalRows = 0;
    let usersWithWorkspaces = 0;
    let usersWithoutWorkspaces = 0;

    // Process each user
    console.log('🔄 Processing user workspace memberships...');

    for (const user of users) {
      const userId = user.id;
      const email = user.email || '';
      // Extract first name from displayName
      const displayName = user.displayName || '';
      const firstName = displayName.split(' ')[0] || '';

      // Fetch user's workspace memberships
      const membershipsSnapshot = await db.collection('memberships')
        .where('userId', '==', userId)
        .get();

      if (membershipsSnapshot.empty) {
        // User has no workspace memberships
        csvRows.push([
          escapeCSV(userId),
          escapeCSV(email),
          escapeCSV(firstName),
          '',
          '',
          ''
        ].join(','));
        totalRows++;
        usersWithoutWorkspaces++;
      } else {
        // User has workspace memberships
        for (const membershipDoc of membershipsSnapshot.docs) {
          const membership = membershipDoc.data();
          const workspaceId = membership.workspaceId || '';
          const role = membership.role || '';

          // Fetch workspace name
          let workspaceName = '';
          if (workspaceId) {
            try {
              const workspaceDoc = await db.collection('workspaces').doc(workspaceId).get();
              if (workspaceDoc.exists) {
                workspaceName = workspaceDoc.data().name || '';
              }
            } catch (error) {
              console.warn(`⚠️  Could not fetch workspace ${workspaceId}: ${error.message}`);
            }
          }

          csvRows.push([
            escapeCSV(userId),
            escapeCSV(email),
            escapeCSV(firstName),
            escapeCSV(workspaceId),
            escapeCSV(workspaceName),
            escapeCSV(role)
          ].join(','));
          totalRows++;
        }
        usersWithWorkspaces++;
      }
    }

    console.log(`✅ Processed ${users.length} users`);
    console.log(`   - ${usersWithWorkspaces} users with workspace memberships`);
    console.log(`   - ${usersWithoutWorkspaces} users without workspace memberships\n`);

    // Write CSV file
    const csvContent = csvRows.join('\n');
    const outputPath = path.join(process.cwd(), 'users.csv');
    fs.writeFileSync(outputPath, csvContent, 'utf8');

    console.log('✅ Export complete!\n');
    console.log(`📄 File saved to: ${outputPath}`);
    console.log(`📊 Total rows: ${totalRows} (excluding header)\n`);

  } catch (error) {
    console.error('❌ Error during export:', error);
    console.error('\n💡 Troubleshooting tips:');
    console.error('   1. Make sure .env.local file exists with Firebase credentials');
    console.error('   2. Check that FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY are set');
    console.error('   3. Verify Firebase service account has read permissions\n');
    process.exit(1);
  }
}

/**
 * Escape CSV values to handle commas, quotes, and newlines
 */
function escapeCSV(value) {
  if (value === null || value === undefined) {
    return '';
  }

  const stringValue = String(value);

  // If value contains comma, quote, or newline, wrap in quotes and escape existing quotes
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}

// Run the export
exportUsers();
