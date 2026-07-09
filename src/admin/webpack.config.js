'use strict';

const path = require('path');

module.exports = (config, webpack) => {
  config.resolve.alias['@strapi/plugin-email/strapi-admin'] = path.resolve(
    __dirname,
    'email-plugin-admin-override.js'
  );

  return config;
};
