// server/mailer.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "edonisaqerimi1@gmail.com", // kjo mbetet emaili yt
    pass: process.env.EMAIL_PASS
  }
});

export const sendCodeEmail = async (recipient, code) => {
  try {
    await transporter.sendMail({
      from: "edonisaqerimi1@gmail.com",
      to: recipient, // destinacioni ndryshohet këtu
      subject: "Kodi i ri",
      text: `Pershendetje 👋\nKodi i gjeneruar është: ${code}`
    });
    console.log("✅ Email u dërgua me sukses!");
  } catch (error) {
    console.error("❌ Gabim gjatë dërgimit:", error);
  }
};
