// /api/auth/<action>
const actionRouter = require('../lib/actionRouter');

module.exports = actionRouter({
  login: require('../lib/auth/login'),
  verify: require('../lib/auth/verify'),
});
