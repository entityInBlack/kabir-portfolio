// One server file that does several jobs. vercel.json turns "/api/posts/list" into
// "/api/posts?action=list", so the web addresses stay the same.
module.exports = (handlers) => (req, res) => {
  const { action } = req.query;
  if (!Object.prototype.hasOwnProperty.call(handlers, action)) {
    return res.status(404).json({ error: 'Not found' });
  }
  return handlers[action](req, res);
};
