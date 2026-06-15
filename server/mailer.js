// mailer.js
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com',
    pass: 'yourpassword'
  }
});

export const sendCodeEmail = async (recipient, code) => {
  await transporter.sendMail({
    from: 'youremail@gmail.com',
    to: recipient,
    subject: 'Kodi yt i ri',
    text: `Kodi i gjeneruar është: ${code}`
  });
};
