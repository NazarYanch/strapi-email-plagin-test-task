const admin = {
  register(app) {
    app.registerPlugin({
      id: 'email',
      name: 'email',
    });
  },
  bootstrap() {},
  async registerTrads() {
    return [];
  },
};

export default admin;
