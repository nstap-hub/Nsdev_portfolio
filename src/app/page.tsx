
import RootLayout from "./layout";
import HomeSection from "../components/sections/HomeSection/page";
import StackSection from "../components/sections/StackSection/page";
import ProjectSection from "../components/sections/ProjectSection/page";
import AboutSection from "../components/sections/AboutSection.tsx/page";
import ContactSection from "../components/sections/ContactSection/page";
import { Navbar } from "../components/layout/Navbar";

export default function Home() {
  return (
    <RootLayout >
       <Navbar/>
      <HomeSection/>
      <StackSection/>
      <ProjectSection/>
      <AboutSection/>
      <ContactSection/>
    </RootLayout>
  );
}
