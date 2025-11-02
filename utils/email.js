const nodemailer = require('nodemailer');
const catchAsync = require('./catchAsync');

const sendEmail = catchAsync(async (options) => {
  // 1) create a transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    // host: process.env.EMAIL_HOST,
    // port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.GMAIL_USERNAME,
      pass: process.env.GMAIL_PASSWORD,
    },
  });
  // 2) define the email options
  const mailOptions = {
    from: process.env.GMAIL_USERNAME,
    to: process.env.GMAIL_TO,
    subject: options.subject,
    text: options.message,
    // html:
  };
  // 3) send the email with nodemailer
  await transporter.sendMail(mailOptions);
});

module.exports = sendEmail;
