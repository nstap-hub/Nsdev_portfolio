import ProjectCard from "../../ui/ProjectCard";
import berserquersQuest_logo from "../../../assets/imgs/berserquersQuest_logo.png";
import SDCEL from "../../../assets/imgs/SDCEL.png";
const ProjectSection = () => {

    return(
         
            <section id="Projects" className="min-h-scren p-20 flex flex-col items-center justify-center">
                   
                <h2 className=" text-4xl font-bold text-emerald-400 mb-12   ">
                    My Projects
                </h2>
               < div className=" w-full max-w-7xl mx-auto ">
                
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-10">
                        <ProjectCard
                            title="Game website"
                            description="website for Berserqer´s quest game developed in Unity with C#" 
                            imageSrc={berserquersQuest_logo}
                            projectLink={"https://nstap-hub.github.io/Berserker-s-Quest-Page/"}
                            
                        />
                        <ProjectCard
                            title="Math School Project "
                            description="SPA for Simulation of liquid cooling water consumption calculation in AI servers " 
                            imageSrc={SDCEL}
                            projectLink={"https://scdel.vercel.app"}
                        
                        />
                    </div>
                  </div>
            </section>
    )
}

export default ProjectSection;