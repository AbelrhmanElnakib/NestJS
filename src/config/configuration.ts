export default () => ({
  port: parseInt(process.env.PORT as string) || 3000,
  database: {
    url: process.env.DB_URL,
  },
  mail: {
    user: process.env.SEND_EMAIL_USER,
    password: process.env.SEND_EMAIL_PASS,
  },
  jwt: {
    accessSecret: process.env.ACCESS_TOKEN_SECRET,
  },
});