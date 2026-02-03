const app = require('./app');
const config = require('./config');

const server = app.listen(config.port, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   儿童识字小报生成器                                         ║
║   Children's Literacy Newsletter Generator                  ║
║                                                            ║
║   Server running on: http://localhost:${config.port}          ║
║   Environment: ${config.nodeEnv}                                    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// 优雅关闭
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

module.exports = server;
