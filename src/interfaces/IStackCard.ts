import { StaticImageData } from "next/image";

export interface IToolIcon {
    src: string | StaticImageData;
    alt: string;
}

export interface IStackCardProps{
    title:string,
    subtitle:string,
    avatarSrc:string | StaticImageData,
    avatarAlt:string,
    toolsIcons:IToolIcon[],
    backgroundColor?:string
}