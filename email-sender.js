const nodemailer = require('nodemailer');

async function main() {
  let testAccount = await nodemailer.createTestAccount();

  let transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });

  let info = await transporter.sendMail({
    from: '"Test Node" <test@example.com>',
    to: "destinataire@example.com",
    subject: "Hello ✔",
    text: "Hello world!",
  });

  console.log("Message envoyé : %s", info.messageId);
  console.log("Aperçu : %s", nodemailer.getTestMessageUrl(info));
}

main().catch(console.error);