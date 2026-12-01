
"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Cart() {

  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice
  } = useCart();

  return (
    <div className="cart-page">

      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">

          <h2>Your Cart is Empty!</h2>

          <p>Add some products to your cart.</p>

          <Link href="/">
            Continue Shopping
          </Link>

        </div>

      ) : (

        <>

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="cart-details">

                <h3>{item.title}</h3>

                <p>Price: ${item.price}</p>

                <p>
                  Quantity: {item.quantity}
                </p>

                <div className="quantity-buttons">

                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>

                </div>

                <p>
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          <div className="cart-total">

            <h2>
              Total: ${totalPrice.toFixed(2)}
            </h2>

            <Link href="/">
              Continue Shopping
            </Link>

          </div>

        </>

      )}

    </div>
  );
}
