const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Suwidha API Documentation',
    version: '1.0.0',
    description: 'Production-ready, highly secure API for GharSeDeal (Suwidha) platform.'
  },
  servers: [
    {
      url: 'http://localhost:5001/api/v1',
      description: 'Development Server'
    }
  ],
  paths: {}
};

module.exports = swaggerDocument;
