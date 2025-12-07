const { app, initializeDatabases } = require('./app');

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

// Start server
const startServer = async () => {
  try {
    // Initialize database connections
    await initializeDatabases();

    // Get local IP address
    const os = require('os');
    const networkInterfaces = os.networkInterfaces();
    let localIP = 'localhost';
    
    for (const name of Object.keys(networkInterfaces)) {
      for (const net of networkInterfaces[name]) {
        if (net.family === 'IPv4' && !net.internal) {
          localIP = net.address;
          break;
        }
      }
    }

    // Start Express server
    const server = app.listen(PORT, HOST, () => {
      console.log(`
╔════════════════════════════════════════╗
║   🚀 Server is running on port ${PORT}   ║
║   Environment: ${process.env.NODE_ENV || 'development'}              ║
╚════════════════════════════════════════╝
      `);
      console.log(`📡 Local: http://localhost:${PORT}/api`);
      console.log(`📱 Network: http://${localIP}:${PORT}/api`);
      console.log(`💊 Health Check: http://${localIP}:${PORT}/health`);
      console.log(`\n🔥 Use http://${localIP}:${PORT} in your Flutter app!`);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM signal received: closing HTTP server');
      server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
      });
    });

    process.on('SIGINT', () => {
      console.log('SIGINT signal received: closing HTTP server');
      server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
      });
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
