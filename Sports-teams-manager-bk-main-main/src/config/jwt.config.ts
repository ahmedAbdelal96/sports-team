export default () => ({
  jwt: {
    secret: process.env.ACCESS_TOKEN_KEY,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
});
