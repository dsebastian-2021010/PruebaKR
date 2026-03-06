const Fastify = require('fastify');
const documentsRoutes = require('./modules/documents/documents.routes');

const app = Fastify({ logger: true });

app.register(documentsRoutes, { prefix: '/documents' });

app.setErrorHandler((error, request, reply) => {
  request.log.error(error);

  reply.status(error.statusCode || 500).send({
    status: 'error',
    message: error.message
  });
});

module.exports = app;