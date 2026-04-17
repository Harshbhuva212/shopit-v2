import nodemailer from "nodemailer";

const sendEmail = async (options) => {
    // console.log("SMTP_HOST:", process.env.SMTP_HOST);
    // console.log("SMTP_PORT:", process.env.SMTP_PORT);
    // console.log("SMTP_EMAIL:", process.env.SMTP_EMAIL);
    // console.log("SMTP_PASSWORD:", process.env.SMTP_PASSWORD ? "SET" : "NOT SET");
    const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        // secure: false //For Mailtrap 2525/587,
        auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD,
        },
    });

    const message = {
        from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM_EMAIL}>`,
        to: options.email,
        subject: options.subject,
        html: options.message,
    };

    await transport.sendMail(message);
};

export default sendEmail;