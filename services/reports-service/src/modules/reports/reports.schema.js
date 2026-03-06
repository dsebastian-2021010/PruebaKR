const createReportSchema = {
  body: {
    type: 'object',
    required: ['title', 'type', 'data'],
    properties: {
      title: { type: 'string' },
      type: {
        type: 'string',
        enum: ['DOCUMENTS', 'EVENTS', 'TEACHERS', 'SYSTEM']
      },
      data: { type: 'object' }
    }
  }
};

module.exports = {
  createReportSchema
};