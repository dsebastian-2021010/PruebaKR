const controller = require('./reports.controller');
const schemas = require('./reports.schema');
const roleMiddleware = require('../../middlewares/role.middleware');

async function routes(fastify) {

  fastify.post(
    '/',
    {
      preHandler: roleMiddleware(['ADMINISTRADOR']),
      schema: schemas.createReportSchema
    },
    controller.createReport
  );

  fastify.get(
    '/',
    {
      preHandler: roleMiddleware(['ADMINISTRADOR'])
    },
    controller.getReports
  );

  fastify.get(
    '/:id',
    {
      preHandler: roleMiddleware(['ADMINISTRADOR'])
    },
    controller.getReport
  );

  fastify.delete(
    '/:id',
    {
      preHandler: roleMiddleware(['ADMINISTRADOR'])
    },
    controller.deleteReport
  );
}

module.exports = routes;