import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    const handleCheckout = () => {
        if (Notification.permission === 'granted') {
            new Notification('Order Placed!', {
                body: `Thank you for your purchase of $${cartTotal.toFixed(2)}!`,
                icon: '/pwa-192x192.png'
            });
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('Order Placed!', {
                        body: `Thank you for your purchase of $${cartTotal.toFixed(2)}!`,
                        icon: '/pwa-192x192.png'
                    });
                }
            });
        }

        alert('Order Placed Successfully!');
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <div className="container page-content empty-cart">
                <h2>Your cart is empty</h2>
                <Link to="/" className="continue-shopping-btn">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container page-content">
            <h1 className="page-title">Shopping Cart</h1>

            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} className="cart-item-image" />
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="cart-item-controls">
                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                        <Minus size={16} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="remove-btn"
                                    aria-label="Remove item"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button onClick={handleCheckout} className="checkout-btn">
                        <CreditCard size={20} />
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
