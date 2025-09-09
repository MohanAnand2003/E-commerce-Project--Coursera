import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <main className="min-h-[70vh] bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1600&q=60')] bg-cover bg-center flex items-center">
      <div className="bg-white/80 max-w-4xl mx-auto p-8 rounded shadow">
        <h1 className="text-4xl font-bold">GreenHouse — Plants for happier homes</h1>
        <p className="mt-4">We curate low-maintenance houseplants to bring calm and fresh air into your space.</p>
        <div className="mt-6 flex gap-3">
          <button onClick={() => navigate('/products')} className="px-4 py-2 bg-green-600 text-white rounded">Get Started</button>
        </div>
      </div>
    </main>
  );
}