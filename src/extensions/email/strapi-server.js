module.exports = (plugin) => {
  plugin.routes['content-api'].routes = [];
  plugin.routes.admin.routes = [];

  return plugin;
};
