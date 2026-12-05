// /api/posts/<action>
const actionRouter = require('../lib/actionRouter');

module.exports = actionRouter({
  list: require('../lib/posts/list'),
  'get-by-slug': require('../lib/posts/get-by-slug'),
  get: require('../lib/posts/get'),
  create: require('../lib/posts/create'),
  update: require('../lib/posts/update'),
  delete: require('../lib/posts/delete'),
});
