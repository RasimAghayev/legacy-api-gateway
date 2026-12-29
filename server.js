'use strict';

const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    res.end('OK');
  });
}

if (require.main === module) {
  createServer().listen(3000);
}

module.exports = { createServer };
