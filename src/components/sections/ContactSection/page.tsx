"use client"
import React,{ useState } from "react";

import type { IContactForm } from "../../../interfaces/IContact";    
//Contact fetch


const ContactSection = () => {
    const [formData, setFormData] = useState<IContactForm>({
        name:'',
        email:'',
        message:'Hello, i would like to get in touch with you regarding...',
    })

    const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  
    const handleChange = (e:React.ChangeEvent<HTMLInputElement |HTMLTextAreaElement>)=>{
        const {name,value} = e.target;

        setFormData(prev =>({
            ...prev,
            [name]:value
        }));
    }

    const handleSubmit = async (e:React.FormEvent)=>{
        e.preventDefault();

        setStatus('loading');
        const response = await fetch('/api/contact',{
            method:"POST",
            body: JSON.stringify(formData),
            headers:{
                "Content-Type":"application/json"
            },
        });
        if(response.ok){
            setStatus('success');
            setFormData({name:'', email:'', message:''});
        }else{
            setStatus('error');
        }
    }
    return( 
        <section id="Contact" className="min-h-1/2 w-4/5 md:w-11/12 rounded-lg p-12  mx-auto  transition duration-300 ease-in-out transform hover:scale-95">
            <div className=" bg-linear-to-br from-purple-600 to-fuchsia-600 p-6  rounded-lg shadow-xl">

            <form onSubmit={handleSubmit} className="space-y-4 " >
               
                    <div className="grid grid-cols-2 gap-4 ">
                        <div className="flex flex-col ">
                            <label htmlFor="name" className="mb-1 font-semibold ">Name: </label>
                            <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="p-2 rounded border-b-stone-600 text-gray-900 border-2 bg-purple-200"
                            />
                        </div>

                        <div className="flex flex-col">
                                <label htmlFor="email" className=" mb-1 font-semibold">Email: </label>
                            <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="p-2 rounded text-gray-900 border-2 bg-purple-200"
                            />
                            </div>
                            
                        <div className="flex flex-col content-cente-safe col-span-2 ">
                                <div className="flex flex-col">
                                    <label htmlFor="message" className="mb-1 font-semibold">Message: </label>
                                    <div className="flex gap-4 h-10 md:h-20">
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={ handleChange}
                                            required
                                            className="p-2 rounded text-gray-900 border-2 bg-purple-200 md:flex-1 w-2/3 md:w-2/3"
                                        /> 
                                        <button type="submit"
                                        disabled={
                                            status ==='loading'}
                                         className="bg-purple-800 text-purple-200 hover:bg-purple-300 hover:text-purple-800 px-6 rounded font-bold transition duration-300 w-1/3 md:w-1/6 md:h-1/2 md:mt-9">{status === 'loading' ? 'Sending...' : 'Send'}</button>
                                         
                                    </div>
                                    {status === 'success' && <p className="text-green-500 mt-2">Message sent successfully!</p>}
                                         {status === 'error' && <p className="text-red-500 mt-2">Failed to send message. Please try again.</p>}
                                </div>
                                
                            
                        </div>
                           
                </div>
              
                
            </form>
            </div>
        </section>
    );
}

export default ContactSection;