import Link from "next/link";
import MyHeader from "@/components/header";
import MyNavigation from "@/components/navigation";

export default async function ProductDetails ({
    params,
}: {
    params: {id : string};
}) {
    const productID = await params;
    return (
        <>
        <MyHeader
         name= "Product"
         message = {`Details of product with ID: ${productID.id}`}
        />
        <MyNavigation />

        <h1>Product Details</h1>
        <p>Product ID: {productID.id}</p>
        </>
    )
}