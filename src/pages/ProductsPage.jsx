import { useEffect, useState } from "react"
import Products from "../components/Products";

// import context
import { useBadget } from "../components/context/BudgetContext";

export default function ProductPage() {

    const [products, setProducts] = useState([]);

    // Chiamata Api
    function fetchProduct() {
        axios.get("https://fakestoreapi.com/products").then(
            (res) => {
                setProducts(res.data)
                console.log(res.data);
            }
        )
    }

    useEffect(() => {
        fetchProduct()
    }, [])


    const { badgetMode } = useBadget();

    const badgetFilter = badgetMode ? products.filter((i) => i.price <= 30) : products

    console.log("badget", badgetMode);

    console.log(badgetFilter);


    return (
        <>
            <div className="container d-flex flex-wrap gap-3 justify-content-center">
                {badgetFilter.map((product) => (
                    <Products key={product.id}
                        product={product} />
                ))}
            </div>
        </>
    )
}