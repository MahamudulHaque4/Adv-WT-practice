import Link from "next/link";

export default function Navigation(){
    return (
        <>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/products/1">Product 1</Link>
        <Link href="/products/2">Product 2</Link>
        </>
    )
}