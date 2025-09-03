const path = require("path");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Project API",
      version: "1.0.0",
      description: "CRUD APIs for User and Admin",
    },
    servers: [
      {
        url: "http://localhost:8000/api/v1",
        description: "Local Development Server",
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
  apis: [path.join(__dirname, "../routes/*.js")],
};

module.exports = require("swagger-jsdoc")(options);
