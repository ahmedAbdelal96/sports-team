export default () => ({
  app: {
    port: parseInt(process.env.PORT, 10) || 8000,
    environment: process.env.NODE_ENV || 'development',
    clientUrl: process.env.CLIENT_URL,
    serverUrl: process.env.SERVER_URL,
    databaseUrl: process.env.DATABASE_URL,
  },
});
