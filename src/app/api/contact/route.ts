import { NextResponse } from "next/server";
import { sendContactEmail } from "../../../services/emailService";

export async function POST(req:Request){
    try {
        const body = await req.json();
        if(!body.email || !body.message){
            return NextResponse.json( {error:"Faltan datos "},{status:400})
        }        
        await sendContactEmail(body);
        return NextResponse.json({message:"sent succesfully"},{status:200})
    } catch (error) {
        console.error("Error en el servidor:", error);
    return NextResponse.json({ error: "Error al enviar el correo" }, { status: 500 });  
        
    }
}