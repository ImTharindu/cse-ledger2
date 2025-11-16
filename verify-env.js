#!/usr/bin/env node

/**
 * Environment Variables Verification Script
 * Run this to check if all required environment variables are properly set
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const requiredVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID',
    'VITE_FIREBASE_MEASUREMENT_ID',
    'VITE_GOOGLE_WEB_CLIENT_ID'
];

console.log('🔍 Checking Environment Variables...\n');

const envPath = path.join(__dirname, '.env');

if (!fs.existsSync(envPath)) {
    console.error('❌ .env file not found!');
    console.log('📝 Please copy .env.example to .env and fill in your values\n');
    process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};

// Parse .env file
envContent.split('\n').forEach(line => {
    line = line.trim();
    if (line && !line.startsWith('#')) {
        const [key, ...valueParts] = line.split('=');
        if (key) {
            envVars[key.trim()] = valueParts.join('=').trim();
        }
    }
});

let allPresent = true;
let allValid = true;

requiredVars.forEach(varName => {
    const value = envVars[varName];
    
    if (!value) {
        console.log(`❌ ${varName} - MISSING`);
        allPresent = false;
    } else if (value.includes('your_') || value.includes('_here')) {
        console.log(`⚠️  ${varName} - Contains placeholder value`);
        allValid = false;
    } else {
        console.log(`✅ ${varName} - Set`);
    }
});

console.log('\n' + '='.repeat(50));

if (!allPresent) {
    console.log('\n❌ Some environment variables are missing!');
    console.log('Please add all required variables to your .env file\n');
    process.exit(1);
} else if (!allValid) {
    console.log('\n⚠️  Some environment variables still have placeholder values!');
    console.log('Please replace placeholder values with your actual Firebase configuration\n');
    process.exit(1);
} else {
    console.log('\n✅ All environment variables are properly set!');
    console.log('You can now run your application.\n');
    process.exit(0);
}
