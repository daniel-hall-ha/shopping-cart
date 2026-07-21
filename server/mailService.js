import nodemailer from "nodemailer";

async function sendMail(data) {

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.APP_PASSWORD
    },
  });

  const info = await transporter.sendMail({
    from: process.env.EMAIL,
    to: process.env.EMAIL,
    subject: `Message from ${data.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p>${data.feedback}</p>
    `,
  });
  console.log(info)
  if (info.response.includes("OK")) {
    return 'OK';
  } else {
    return 'F';
  }
}

export default sendMail