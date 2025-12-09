import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { Plus } from 'lucide-react';

const ProductList = () => {
    const { addToCart } = useCart();

    return (
        <div className="container page-content">
            <h1 className="page-title">Featured Products</h1>
            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <Link to={`/product/${product.id}`} className="product-image-link">
                            <img src={product.image} alt={product.name} className="product-image" />
                        </Link>
                        <div className="product-info">
                            <Link to={`/product/${product.id}`} className="product-name">
                                {product.name}
                            </Link>
                            <p className="product-category">{product.category}</p>
                            <div className="product-footer">
                                <span className="product-price">${product.price.toFixed(2)}</span>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="add-to-cart-btn"
                                    aria-label="Add to cart"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
