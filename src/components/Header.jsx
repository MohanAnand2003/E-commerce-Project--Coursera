import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function useCartTotals() {
  const items = useSelector((s) => s.cart.items);
  const totalCount = Object.keys(items).reduce((acc, id) => acc + items[id].qty, 0);
  return { totalCount };
}

export default function Header() {
  const { totalCount } = useCartTotals();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold">GreenHouse</Link>
          <nav className="hidden sm:flex gap-3">
            <Link to="/products" className="px-3 py-1 rounded hover:bg-gray-100">Shop</Link>
            <Link to="/cart" className="px-3 py-1 rounded hover:bg-gray-100">Cart</Link>
          </nav>
        </div>
        <Link to="/cart" className="relative inline-flex items-center gap-2 px-3 py-1 border rounded">
          <span className="text-sm">Cart</span>
          <span className="ml-2 inline-flex items-center justify-center rounded-full bg-green-600 text-white text-xs w-6 h-6">{totalCount}</span>
        </Link>
      </div>
    </header>
  );
}