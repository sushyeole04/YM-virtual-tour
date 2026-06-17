// Script to create the first admin user
require('dotenv').config();
const http = require('http');

const port = process.env.PORT || 3000;

const adminData = {
  username: 'admin',
  email: 'admin@virtualtour.edu',
  password: 'admin123',
  role: 'admin'
};

const postData = JSON.stringify(adminData);

const options = {
  hostname: 'localhost',
  port: port,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log(`Creating admin user on port ${port}...\n`);

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      if (res.statusCode === 201) {
        console.log('✅ Admin user created successfully!\n');
        console.log('Login Credentials:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Email:    ', adminData.email);
        console.log('Password: ', adminData.password);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        console.log(`Admin Panel: http://localhost:${port}/admin/login.html`);
      } else {
        console.error('❌ Error:', response.message || 'Failed to create admin');
        if (response.message && response.message.includes('already exists')) {
          console.log('\n💡 Admin user already exists. Use these credentials to login:');
          console.log('Email:    ', adminData.email);
          console.log('Password: ', adminData.password);
        }
      }
    } catch (error) {
      console.error('❌ Parse error:', error.message);
      console.log('Response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Connection error:', error.message);
  console.log('\n⚠️  Make sure the server is running:');
  console.log('   npm run dev\n');
});

req.write(postData);
req.end();
