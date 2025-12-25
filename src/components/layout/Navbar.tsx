"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
const navLinks =
[
    {name:'Stack', to:"/#Stack"},
    {name:'About', to:"/#About"},
    {name:'Projects', to:"/#Projects"}

];



 export const Navbar = () =>{
    const pathname = usePathname();
        return(
            <nav className=" flex w-full z-10 blackdrop-blur-md items-center">
                <ul className=" flex list-none p-0 m-0 ml-auto gap-x-6 items-center mr-18">
                 {
                    navLinks.map((link)=>(
                        <li key={link.name} className="text-center">
                          
                        <Link 
                        href={link.to}
                        className={pathname === link.to ? "text-blue-500 font-bold" : "text-orange-500 hover:text-orange-600 text-2xl"}
                        >
                            {link.name}
                        </Link>
                        </li>
                    ))
                 }
                </ul>
            </nav>
        )
}