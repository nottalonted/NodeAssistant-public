import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NodeAssistant API',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      schemas: {
        ChatRequest: {
          type: 'object',
          required: ['message'],
          properties: {
            message: { type: 'string', example: 'Hello' },
          },
        },
        ChatResponse: {
          type: 'object',
          required: ['message'],
          properties: {
            message: { type: 'string', example: 'Hi!' },
          },
        },
      },
    },
  },
  apis: ['./src/**/*.ts'], // where it reads JSDoc annotations
});
