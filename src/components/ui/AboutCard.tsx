import type {IAboutCard} from"../../interfaces/IAbout.js"

 const AboutCard = ({
    title,
    description
 }:IAboutCard) =>{
    return (
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:grid-cols-1 text-left p-6 rounded-3xl w-max-7xl items-center shadow-gray-600 shadow-2xl
        bg-linear-to-br from-purple-600 to-fuchsia-600 transition duration-300 ease-in-out transform hover:scale-105 pb-10">
            <h2 className="text-extrabold text-3xl text-purple-100 font-semibold">
                {title}
            </h2>
            <p className="text-purple-200 font-mono">
            {description}
            
            </p>
        
        </div>
    );

}

export default AboutCard;