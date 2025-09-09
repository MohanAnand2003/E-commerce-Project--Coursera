import React from "react";
import PlantCard from "../components/PlantCard";

const PLANTS = [
  { id: 'p1', name: 'Fiddle Leaf Fig', price: 35.00, category: 'Indoor', thumbnail: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=60' },
  { id: 'p2', name: 'Snake Plant', price: 18.50, category: 'Indoor', thumbnail: 'https://images.unsplash.com/photo-1601294378261-6b06f3b3f7c8?w=800&q=60' },
  { id: 'p3', name: 'Aloe Vera', price: 12.00, category: 'Succulent', thumbnail: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=60' },
  { id: 'p4', name: 'Jade Plant', price: 22.00, category: 'Succulent', thumbnail: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=800&q=60' },
  { id: 'p5', name: 'Boston Fern', price: 25.50, category: 'Outdoor', thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=60' },
  { id: 'p6', name: 'Rubber Plant', price: 29.00, category: 'Outdoor', thumbnail: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=60' },
];

export default function Products() {
  const categories = [...new Set(PLANTS.map(p => p.category))];

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">Plants for Sale</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLANTS.map((p) => <PlantCard key={p.id} plant={p} />)}
      </div>
      <section className="mt-8">
        <h3 className="text-xl font-semibold mb-2">Categories</h3>
        <div className="flex gap-3 flex-wrap">
          {categories.map(c => (
            <span key={c} className="px-3 py-1 border rounded">{c}</span>
          ))}
        </div>
      </section>
    </main>
  );
}