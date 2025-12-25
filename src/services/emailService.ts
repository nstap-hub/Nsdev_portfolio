import nodemailer from 'nodemailer';
import { IContactForm } from '../interfaces/IContact';

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.EMAIL_USER ,
        pass:process.env.EMAIL_PASS
    },
});
export const sendContactEmail = async (data:IContactForm)=>{
    const mailOptions ={
        from: process.env.EMAIL_USER, 
        to:process.env.EMAIL_USER,
        subject: `Message from ${data.name}`,
        text: `Remitente: ${data.name}  ( ${data.email})\n\nMessage: ${data.message}`,
    };
    return await transporter.sendMail(mailOptions);
    
}