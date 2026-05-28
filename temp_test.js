const http = require('http');
const dataReg = JSON.stringify({ username: 'testuser', email: 'test@example.com', password: 'Password123' });
const dataLogin = JSON.stringify({ email: 'test@example.com', password: 'Password123' });
function request(path, data) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: 'localhost', port: 5000, path, method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}
(async () => {
  try {
    const reg = await request('/api/register', dataReg);
    console.log('REGISTER', reg.statusCode, reg.body);
  } catch (e) {
    console.error('REGISTER ERROR', e.message);
  }
  try {
    const login = await request('/api/login', dataLogin);
    console.log('LOGIN', login.statusCode, login.body);
  } catch (e) {
    console.error('LOGIN ERROR', e.message);
  }
})();
