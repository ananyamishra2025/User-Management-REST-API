const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const userRoutes = require('./routes/userRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets
app.use(express.static(path.join(__dirname, 'public')));

// Serve Postman collection file statically
app.get('/User_Management_API.postman_collection.json', (req, res) => {
  res.sendFile(path.join(__dirname, '../User_Management_API.postman_collection.json'));
});

// Swagger OpenAPI Specification configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User Management REST API',
      version: '1.0.0',
      description: 'Production-ready RESTful API for User entity management with complete CRUD operations, JSON data persistence, input validation, and Postman testing support.',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local Development Server'
      }
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          required: ['name', 'email', 'age'],
          properties: {
            id: {
              type: 'string',
              description: 'Unique auto-generated ID (UUID format)',
              example: 'u-101'
            },
            name: {
              type: 'string',
              description: 'Full name of the user',
              example: 'Alice Smith'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Unique email address',
              example: 'alice.smith@example.com'
            },
            age: {
              type: 'integer',
              description: 'Age in years',
              example: 28
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              example: '2026-08-01T10:00:00.000Z'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              example: '2026-08-01T10:00:00.000Z'
            }
          }
        },
        UserInput: {
          type: 'object',
          required: ['name', 'email', 'age'],
          properties: {
            name: { type: 'string', example: 'Alice Smith' },
            email: { type: 'string', example: 'alice.smith@example.com' },
            age: { type: 'integer', example: 28 }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: { type: 'string', example: 'Validation Error' },
            message: { type: 'string', example: 'A user with this email address already exists' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/users', userRoutes);

// Centralized Error Middleware
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
