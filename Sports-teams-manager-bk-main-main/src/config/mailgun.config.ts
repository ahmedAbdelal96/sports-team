export default () => ({
  mailgun: {
    apiKey: process.env.MAILGUN_API_KEY,
    mailGunDomain: process.env.MAILGUN_DOMAIN,
    mailGunEmail: process.env.MAILGUN_EMAIL,
  },
});
