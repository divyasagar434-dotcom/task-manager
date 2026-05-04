const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors());

// Root route (FIX)
app.get('/', (req, res) => {
  res.send('API Gateway is running');
});

// User Service
app.use('/users', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: { '^/users': '' }
}));

// Task Service
app.use('/tasks', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: { '^/tasks': '' }
}));

app.listen(3000, () => {
  console.log("API Gateway running on http://localhost:3000");
});