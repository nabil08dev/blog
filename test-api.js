#!/usr/bin/env node

/**
 * Simple API test script for Blog App
 * Run with: node test-api.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';
const API_BASE = `${BASE_URL}/api`;

// Test configuration
const tests = [
  {
    name: 'Health Check',
    method: 'GET',
    url: `${BASE_URL}/health`,
    expectedStatus: 200
  },
  {
    name: 'Get All Posts',
    method: 'GET',
    url: `${API_BASE}/posts`,
    expectedStatus: 200
  },
  {
    name: 'Get Posts with Pagination',
    method: 'GET',
    url: `${API_BASE}/posts?page=1&limit=5`,
    expectedStatus: 200
  },
  {
    name: 'Search Posts',
    method: 'GET',
    url: `${API_BASE}/posts?q=welcome`,
    expectedStatus: 200
  },
  {
    name: 'Advanced Search',
    method: 'GET',
    url: `${API_BASE}/posts/search?author=Admin`,
    expectedStatus: 200
  }
];

// Helper function to make HTTP requests
function makeRequest(method, url, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const parsedBody = body ? JSON.parse(body) : null;
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: parsedBody
          });
        } catch (error) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Run tests
async function runTests() {
  console.log('🧪 Starting API tests...\n');
  
  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      console.log(`Testing: ${test.name}`);
      console.log(`  ${test.method} ${test.url}`);
      
      const response = await makeRequest(test.method, test.url);
      
      if (response.statusCode === test.expectedStatus) {
        console.log(`  ✅ PASS - Status: ${response.statusCode}`);
        passed++;
      } else {
        console.log(`  ❌ FAIL - Expected: ${test.expectedStatus}, Got: ${response.statusCode}`);
        failed++;
      }
      
      // Show response summary
      if (response.body && response.body.data) {
        if (Array.isArray(response.body.data.items)) {
          console.log(`  📊 Response: ${response.body.data.items.length} items, total: ${response.body.data.total}`);
        } else if (response.body.data.status) {
          console.log(`  📊 Response: ${response.body.data.status}`);
        }
      }
      
      console.log('');
      
    } catch (error) {
      console.log(`  ❌ ERROR - ${error.message}`);
      failed++;
      console.log('');
    }
  }

  // Summary
  console.log('📋 Test Summary');
  console.log(`  ✅ Passed: ${passed}`);
  console.log(`  ❌ Failed: ${failed}`);
  console.log(`  📊 Total: ${tests.length}`);
  
  if (failed === 0) {
    console.log('\n🎉 All tests passed! The API is working correctly.');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the API implementation.');
  }
}

// Check if server is running
async function checkServer() {
  try {
    const response = await makeRequest('GET', `${BASE_URL}/health`);
    if (response.statusCode === 200) {
      console.log('🚀 Server is running! Starting tests...\n');
      await runTests();
    } else {
      console.log('⚠️  Server responded but health check failed');
    }
  } catch (error) {
    console.log('❌ Cannot connect to server. Make sure it\'s running with: npm run dev');
    console.log(`   Expected server at: ${BASE_URL}`);
  }
}

// Start testing
checkServer();

