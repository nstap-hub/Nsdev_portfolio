import { StaticImageData } from "next/image";

export  interface IProject {
    title: string,
    description: string,
    imageSrc: string | StaticImageData,
    projectLink: string,
    backgroundColor?: string 
}