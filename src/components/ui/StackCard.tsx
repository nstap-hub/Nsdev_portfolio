import type { IStackCardProps } from "../../interfaces/IStackCard";
import Image from "next/image";
const StackCard = ({
title,
subtitle,
avatarSrc,
avatarAlt,
toolsIcons,
backgroundColor="bg-linear-to-tl  from-orange-500 to-pink-600"
}:IStackCardProps)=>{
    return(
         <div className={`p-6 mx-2 my-1 mt-10 rounded-xl shadow-2xl transition duration-500 ease-in-out  transform hover:scale-105 ${backgroundColor}`}>
        {/**Title & Avatar */}
        <div className="flex items-center justify-between  mb-4 pb-4">
             <div className="text-left">
                <h3 className="text-2xl font-bold text-white mb-1">
                    {title}
                </h3>
                <p className=" text-md font-semibold text-gray-950">
                    {subtitle}
                </p>

                {/**Avatar /Main Image*/}
                <div className=" w-20 h-20 rounded-full overflow-hidden bg-white flex items-center justify-center">
                    <Image src={avatarSrc} alt={avatarAlt} className="w-full h-full object-cover"/>

                </div>
            </div>
            {/*Icons Container*/}
            <div className=" mt-4">
                <p className="text-sm font-semibold  text-white ml-2 mb-3">Tools:</p>    
                  <div className=" flex flex-wrap gap-4 justify-center">
                    {toolsIcons.map((icon,index)=>(
                        <div key={index} className="w-16 h-16 p-1 bg-white rounded-full shadow-lg">
                            <Image src={icon.src} alt={icon.alt} className="w-full h-full object-contain"/>
                        </div>

                    ))}
                </div>
                
                          
            </div>            
        </div>
    </div>
    );
}

export default StackCard;