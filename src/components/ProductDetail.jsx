import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ArrowLeft, ShoppingBag } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="container">Product not found</div>;
    }

    return (
        <div className="container page-content">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={20} />
                Back
            </button>

            <div className="product-detail">
                <div className="detail-image-container">
                    <img src={product.image} alt={product.name} className="detail-image" />
                </div>
                <div className="detail-info">
                    <span className="detail-category">{product.category}</span>
                    <h1 className="detail-title">{product.name}</h1>
                    <p className="detail-price">${product.price.toFixed(2)}</p>
                    <p className="detail-description">{product.description}</p>

                    <button
                        onClick={() => addToCart(product)}
                        className="add-to-cart-large-btn"
                    >
                        <ShoppingBag size={20} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
