import type { IProject } from "../../interfaces/IProject";
import Image from "next/image";
const ProjectCard = ({
    title,
    description,
    imageSrc,
    projectLink,
    backgroundColor = "bg-linear-to-br from-lime300 to-emerald-500"

}:IProject)=>{

    return(
         <div className={`p-6 rounded-xl shadow-2xl transition duration-300 ease-in-out transform hover:scale-105 flex flex-col justify-between h-full ${backgroundColor}`}>
            
            <div> 
                
                <div className=" grew-full md:h-48 rounded-lg overflow-hidden bg-gray-900 flex items-center justify-center mb-4">
                    <Image src={imageSrc} alt={title} className="w-full h-full object-cover"/>
                </div>
                
                {/* 2. Tittle & Description */}
                <h3 className=" text-2xl font-extrabold text-emerald-200 mb-2">
                    {title}
                </h3>
              
                <p className="text-md font-medium text-emerald-300 mb-6 min-h-16"> 
                    {description}
                </p>
            </div>
            
            <a 
                href={projectLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block py-2 px-4 bg-emerald-500 shadow-emerald-700 text-white font-semibold rounded-lg hover:bg-emerald-300 hover:text-emerald-950 transition duration-300 text-center mt-4"
            > 
                Go to Link
            </a>
            
        </div>
    );
}

export default ProjectCard;