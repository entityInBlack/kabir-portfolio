// /api/upload/<action>
const actionRouter = require('../lib/actionRouter');

module.exports = actionRouter({
  image: require('../lib/upload/image'),
  'delete-image': require('../lib/upload/delete-image'),
});
