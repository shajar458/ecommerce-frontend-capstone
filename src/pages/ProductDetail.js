import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProductById, fetchProducts } from "../services/api";
import { useCart } from "../contexts/CartContext";
import ProductList from "../components/ProductList/ProductList";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    fetchProductById(id).then((data) => {
      setProduct(data);

      // Fetch all products to find similar ones
      fetchProducts().then((allProducts) => {
        const similar = allProducts
          .filter(
            (p) =>
              p.category === data.category && p.id !== data.id
          )
          .slice(0, 3);

        setRecommended(similar);
      });
    });
  }, [id]);

  if (!product) return <p>Loading product...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.title}</h2>

      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <p>{product.description}</p>
      <p><strong>₹ {product.price}</strong></p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      {/* 🔥 RECOMMENDATIONS */}
      {recommended.length > 0 && (
        <>
          <h3 style={{ marginTop: "40px" }}>
            You might also like
          </h3>
          <ProductList products={recommended} />
        </>
      )}
    </div>
  );
};

export default ProductDetail;
