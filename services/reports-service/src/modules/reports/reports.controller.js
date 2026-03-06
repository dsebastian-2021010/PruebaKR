const service = require('./reports.service');

const createReport = async (request, reply) => {

  const userId = request.headers['x-user-id'];

  const report = await service.createReport(
    request.body,
    userId
  );

  reply.code(201).send({
    message: 'Report generated',
    data: report
  });
};

const getReports = async (request, reply) => {

  const reports = await service.getReports();

  reply.send({
    total: reports.length,
    data: reports
  });
};

const getReport = async (request, reply) => {

  const report = await service.getReport(request.params.id);

  reply.send({ data: report });
};

const deleteReport = async (request, reply) => {

  const report = await service.deleteReport(request.params.id);

  reply.send({
    message: 'Report deleted',
    data: report
  });
};

module.exports = {
  createReport,
  getReports,
  getReport,
  deleteReport
};