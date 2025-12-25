import Nsdev from "../../../assets/imgs/Nsdev.jpeg"
import AboutCard from "../../ui/AboutCard";
import ProfileCard from "../../ui/Profile";
const AboutSection = () =>{

    return(  
        <section id="About" className="min-h-screen p-20 text-purple-700" >
            <div className="pb-10">

                <h2 className="text-5xl font-extrabold text-center mb-16">
                About Me
                </h2>
                <AboutCard title="  My Journey: From curiosity to fascination"
                        description="Ever since I was a child, I've always been fascinated by how things work. As I grew up, I felt the same way, but in a different way—not about tangible things, but more about systems, apps, workflows, things I used every day, and things other people used.
                            When you get into it, you realize how important and valuable they are. Just knowing that someone is using something you made is simply magical. You feel proud, and that's why I do what I do and want to continue doing it: CREATING, LEARNING, UPDATING, IMPROVING "
                            />      

            </div>

         
              <ProfileCard ImageCard={{src:Nsdev, alt:"profile"}} />
        <div className="flex flex-col items-center space-y-8 p-6 rounded-2xl">
          
            </div>
        
        </section>

    );
}

export default AboutSection;