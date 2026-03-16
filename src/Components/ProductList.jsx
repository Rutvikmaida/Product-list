import { useState, useEffect } from "react";
import axios from "axios";


function ProductList() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
        .then((res) => {
            setProducts(res.data);
        })
        .catch((err) => {
            console.log(err);
        });
    }, []);

    return (
        <div className="container">
            <h2>Product List</h2>

            <div className="product-grid">
                {products.map((item) => (
                    <div className="card" key={item.id}>
                        <img src={item.image} width="120" />
                        <h4>{item.title}</h4>
                        <p>${item.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;