import { StaticImageData } from "next/image";

export interface IProfileIcon{
    src:string | StaticImageData,
    alt:string
}
export interface IProfileCard {
    ImageCard:IProfileIcon,
}