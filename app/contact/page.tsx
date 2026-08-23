import MyHeader from "@/components/header"
import MyNavigation from "@/components/navigation"
import Link from "next/link";

export default function ContactInfo() {
    return (
        <>
            <MyHeader name="Contact Us" message="We would love to hear from you!" />
            <MyNavigation />

            <h1>Contact Us</h1> 
            <p>You can reach us at contact@company.com</p>
        </>
    )
}