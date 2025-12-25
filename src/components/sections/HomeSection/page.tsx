import Image from "next/image";
import Logo from "../../../assets/imgs/Logo.png";
import  Link  from "next/link";

 const HomeSection = () => {
    return(
        <section id="Home" className="min-h-screen flex items-center justify-center py-20">
            <div className="container mx-auto p-4 text-white">
                {/*main container*/}
                <div className=" flex flex-col items-center justiify-center text-center">
                    <h2 className="text-7xl md:text-8xl font-extrabold text-pink-600 mb-4 ">
                        Nestor AP
                    </h2>
                    <p className="text-2xl text-indigo-200 font-light mb-8">
                        Web Developer
                    </p>

                    {/*image*/}
                    <div className="w-4/5 max-w-xl mb-10">
                        <Image src={Logo} alt="logo" className="w-full h-auto "/>
                    </div>
                    <p className="text-lg md:text-3xl max-w-2xl mx-auto font-semibold text-emerald-300 leading pb-4 ">
                        Focused on growing up and fulfilling your commands at the same time.
                    </p>

                    <Link href ="/#Contact" className="bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-300">
                    Contact Me
                    </Link>
                </div>
            </div>
     </section>
    );
}
export default HomeSection;