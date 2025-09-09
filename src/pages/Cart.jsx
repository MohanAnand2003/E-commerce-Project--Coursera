import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((s) => s.cart.items);
  const productIds = Object.keys(items);
  const totalCount = productIds.reduce((acc, id) => acc + items[id].qty, 0);
  const totalCost = productIds.reduce((acc, id) => acc + items[id].qty * items[id].product.price, 0);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">Shopping Cart</h2>
      <div className="mb-4 flex items-center gap-6">
        <div>Total items: <strong>{totalCount}</strong></div>
        <div>Total cost: <strong>${totalCost.toFixed(2)}</strong></div>
      </div>
      <div className="bg-white border rounded p-4">
        {productIds.length === 0 ? (
          <div className="py-8 text-center">
            <p className="mb-4">Your cart is empty.</p>
            <button onClick={() => navigate('/products')} className="px-4 py-2 bg-green-600 text-white rounded">Continue Shopping</button>
          </div>
        ) : (
          <>
            {productIds.map((id) => <CartItem key={id} id={id} info={items[id]} />)}
            <div className="mt-4 flex justify-between items-center">
              <button onClick={() => dispatch(clearCart())} className="px-3 py-2 border rounded text-red-600">Clear Cart</button>
              <button onClick={() => alert("Checkout coming soon!")} className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}