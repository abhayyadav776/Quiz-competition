const axios = require('axios');
const fs = require('fs');

async function testFlow() {
  let log = '';
  try {
    const email = `test_${Date.now()}@test.com`;
    // Register
    log += 'Registering user...\n';
    await axios.post('http://127.0.0.1:5000/api/auth/register', { username: `user_${Date.now()}`, email, password: 'password123' });

    // Forgot
    log += 'Requesting reset link...\n';
    const forgotRes = await axios.post('http://127.0.0.1:5000/api/auth/forgot-password', { email });
    log += 'Reset Response: ' + JSON.stringify(forgotRes.data) + '\n';
    
    // Reset
    log += 'Testing reset with token...\n';
    const token = forgotRes.data.token;
    const resetRes = await axios.post(`http://127.0.0.1:5000/api/auth/reset-password/${token}`, { password: 'newpassword123' });
    log += 'Reset Password Success: ' + JSON.stringify(resetRes.data) + '\n';
    
  } catch (err) {
    log += 'ERROR: ' + JSON.stringify(err.response ? err.response.data : err.message) + '\n';
  }
  fs.writeFileSync('result.txt', log);
}

testFlow();
