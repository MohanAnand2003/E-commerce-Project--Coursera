import React from "react";
import { useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeItem } from "../store/cartSlice";

export default function CartItem({ id, info }) {
  const dispatch = useDispatch();
  const { product, qty } = info;

  return (
    <div className="flex gap-4 border-b py-4 items-center">
      <img src={product.thumbnail} alt={product.name} className="w-24 h-24 object-cover rounded" />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">{product.name}</h4>
          <p className="font-medium">${product.price.toFixed(2)}</p>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button onClick={() => dispatch(decreaseQty(id))} className="px-2 py-1 border rounded">-</button>
          <span>{qty}</span>
          <button onClick={() => dispatch(increaseQty(id))} className="px-2 py-1 border rounded">+</button>
          <button onClick={() => dispatch(removeItem(id))} className="ml-4 px-2 py-1 border rounded text-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}