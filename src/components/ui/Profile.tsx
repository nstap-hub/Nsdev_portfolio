import type { IProfileCard } from "../../interfaces/IProfile";
import Image from "next/image";
const ProfileCard = ({ImageCard}:IProfileCard)=>{
    return(
        <div className="flex flex-col md:mx-auto rounded-xl bg-linear-to-tr from-purple-600 to-fuchsia-600 transition duration-300 ease-in-out transform hover:scale-105 md:pb-10 p-10">
         <div className="w-32 h-32 md:w-72 md:h-72 mx-auto rounded-full overflow-hidden border-4 border-fuchsia-600">
                <Image src={ImageCard.src} alt={ImageCard.alt} className="w-full h-full object-cover"/>
        </div>
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-center pt-4 pb-4  ">
                <div className="w-34 h-20 md:w-full lg:w-full rounded-lg  bg-purple-200 text-purple-700 hover:bg-purple-700 hover:text-purple-200">
                    <p className=" md:text-4xl font-extrabold transition duration-300 ">
                        1 +                   
                    </p>
                    <p className="text-lg"> 
                        year experience
                    </p>
                </div>
                 <div className="w-34 h-20 md:w-full lg:w-full rounded-lg transition duration-300 bg-purple-200 text-purple-700 hover:bg-purple-700 hover:text-purple-200">
                    <p className=" md:text-3xl font-extrabold">
                        Node.js & .Net
                    </p>
                    <p className="text-lg "> 
                        Backend
                    </p>
                </div>
            </div>


        <ul className=" list-disc text-md md:list-disc text-purple-100 md:text-2xl md:p-10 font-mono  ">
            <li>
                 Continuous learning: Always seeking best practices, not just quick fixes.
            </li>
            <li>
                 Clear technical communication: Ability to translate code into business objectives.
            </li>
            <li>
            Full-stack approach: Deep understanding of an application s lifecycle.
            </li>
        </ul>

    </div>
    );
}
export default ProfileCard;