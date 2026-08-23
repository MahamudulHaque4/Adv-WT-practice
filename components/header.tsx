import Image from "next/image";

export default function MyHeader(props: { name : string, message : string }) {
    return (
       <>
       {/* <Image
         src="/"
         alt="Logo"
         width={100}
         height={100}
       /> */}
       <h1>{props.name}</h1>
       <p>{props.message}</p>
       </> 
    )
}