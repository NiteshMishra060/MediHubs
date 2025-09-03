// swagger.js
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NearPG API Documentation',
      version: '1.0.0',
      description: 'Welcome to NearPG API\n\nA platform to explore PGs and their related APIs.',
    },
    servers: [
      {
        url: 'http://localhost:8000/api/v1',
        description: 'Local Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // apis: ['./routes/**/*.js'], // Adjust path to match your routes directory
  apis: ['./src/routes/admin/*.js','./src/routes/Owner/*.js'], 

};

const swaggerSpec = swaggerJSDoc(options);

module.exports = {
  swaggerUi,    
  swaggerSpec,
};
