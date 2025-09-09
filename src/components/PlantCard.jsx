import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const inCart = !!items[plant.id];

  return (
    <div className="border rounded p-3 flex flex-col">
      <img src={plant.thumbnail} alt={plant.name} className="h-40 object-cover rounded" />
      <h3 className="mt-3 font-semibold">{plant.name}</h3>
      <p className="text-sm mt-1">${plant.price.toFixed(2)}</p>
      <button
        onClick={() => dispatch(addToCart(plant))}
        disabled={inCart}
        className={`mt-3 w-full px-3 py-2 rounded ${inCart ? "bg-gray-300 text-gray-700" : "bg-green-600 text-white"}`}
      >
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}