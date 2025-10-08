import { useEffect, useState } from "react"
import Products from "../components/Products";

// import context
import { useBudget } from "../components/context/BudgetContext";

export default function ProductPage() {

    const [products, setProducts] = useState([]);

    // Chiamata Api
    function fetchProduct() {
        axios.get("https://fakestoreapi.com/products").then(
            (res) => {
                setProducts(res.data)
            }
        )
    }

    useEffect(() => {
        fetchProduct()
    }, [])


    const { budgetMode } = useBudget();

    const budgetFilter = budgetMode ? products.filter((i) => i.price <= 30) : products

    return (
        <>
            <div className="container d-flex flex-wrap gap-3 justify-content-center">
                {budgetFilter.map((product) => (
                    <Products key={product.id}
                        product={product} />
                ))}
            </div>
        </>
    )
}