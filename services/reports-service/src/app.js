const Fastify = require('fastify');
const reportsRoutes = require('./modules/reports/reports.routes');

const app = Fastify({ logger: true });

app.register(reportsRoutes, { prefix: '/reports' });

app.setErrorHandler((error, request, reply) => {
  request.log.error(error);

  reply.status(error.statusCode || 500).send({
    status: 'error',
    message: error.message
  });
});

module.exports = app;