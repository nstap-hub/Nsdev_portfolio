import StackCard from "../../ui/StackCard"

import netframework_logo from "../../../assets/imgs/netframework.png";
import back_logo from "../../../assets/imgs/back.png";
import front_logo from "../../../assets/imgs/front.png";
import nextjs_logo from "../../../assets/imgs/nextjs.png";
import react_logo from "../../../assets/imgs/react.png";
import  tailwind_logo from"../../../assets/imgs/tailwind.png";
import mysql_logo from "../../../assets/imgs/mysql.png";  
import  postgresql_logo from "../../../assets/imgs/postgresql.png";
import database_logo from "../../../assets/imgs/database.png";
import docker_logo from "../../../assets/imgs/docker.png";
import  devops_logo from "../../../assets/imgs/devops.png";

const frontendTools = [
  {src: react_logo, alt: 'React Logo'},
  {src: tailwind_logo, alt: 'Tailwind Logo'}
  
];

const backendTools = [
{src: netframework_logo, alt: '.NET Framework Logo'},
  {src: nextjs_logo, alt: 'Nextjs Logo'}
]
const databaseTools = [
    {src: mysql_logo, alt: 'MySQL Logo'},
    {src: postgresql_logo, alt: 'PostgreSQL Logo'}
]
const devopsTools = [
    {src: docker_logo, alt: 'Docker Logo'}
];

const StackSection = () => {
    return (
      
            <section id ="Stack" className="min-h-screen p-20 flex flex-col items-center justify-center" >
                <h2 className="text-4xl font-bold  text-orange-400 mb-12"> My Stack</h2>
                    <div className="w-full max-w-7xl mx-auto ">

            
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
                            <StackCard title="Frontend Tools"
                            subtitle="Reatc and TailwindCSS"
                            avatarSrc={front_logo}
                            avatarAlt="front"
                            toolsIcons={frontendTools}
                            />

                            <StackCard title="Backend Tools"
                            subtitle=".NET Framework and nextjs"
                            avatarSrc={back_logo}
                            avatarAlt="back"
                            toolsIcons={backendTools}
                        />

                            <StackCard title="Database"
                            subtitle="MySQL and Postgresql Database"
                            avatarSrc={database_logo}
                            avatarAlt="database"
                            toolsIcons={databaseTools}
                            />
                            <StackCard 
                            title="Devops"
                            subtitle="Containers"
                            avatarSrc={devops_logo}
                            avatarAlt="docker"
                            toolsIcons={devopsTools}
                            />
                         </div>
                     </div>

           </section>
    )
}
export default StackSection;