import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import "./Checkout.css";

function Checkout() {
    const { cartItems } = useContext(CartContext);

    const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    });

    const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
    );

    const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
    };

    const handleSubmit = (e) => {
    e.preventDefault();

    alert(
        `Order placed successfully!\nThank you, ${formData.fullName}`
    );

    console.log("Customer Details:", formData);
    console.log("Ordered Items:", cartItems);
    };

    return (
    <div className="checkout-page">
        <h1>Checkout</h1>

        <div className="checkout-container">

        {/* Customer Form */}

        <form
            className="checkout-form"
            onSubmit={handleSubmit}
        >
            <h2>Shipping Details</h2>

            <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            required
            value={formData.fullName}
            onChange={handleChange}
            />

            <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
            />

            <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            value={formData.phone}
            onChange={handleChange}
            />

            <textarea
            name="address"
            placeholder="Address"
            required
            rows="4"
            value={formData.address}
            onChange={handleChange}
            />

            <input
            type="text"
            name="city"
            placeholder="City"
            required
            value={formData.city}
            onChange={handleChange}
            />

            <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            required
            value={formData.pincode}
            onChange={handleChange}
            />

            <button type="submit">
            Place Order
            </button>
        </form>

        {/* Order Summary */}

        <div className="order-summary">
            <h2>Order Summary</h2>

            {cartItems.length === 0 ? (
            <p>No items in cart.</p>
            ) : (
            <>
                {cartItems.map((item, index) => (
                <div
                    key={`${item.id}-${index}`}
                    className="summary-item"
                >
                    <span>{item.title}</span>
                    <span>₹{item.price}</span>
                </div>
                ))}

                <hr />

                <h3>Total: ₹{total}</h3>
            </>
            )}
        </div>

        </div>
    </div>
    );
}

export default Checkout;