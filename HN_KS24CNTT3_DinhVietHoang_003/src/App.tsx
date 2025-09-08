import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import Pagination from "./components/Pagination";
import type { Product } from "./types";

const LS_KEY = "products";

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) return JSON.parse(saved);

    return [
      {
        id: Date.now() - 2,
        name: "Laptop Dell XPS 13",
        price: 29990000,
        inStock: true,
      },
      {
        id: Date.now() - 1,
        name: "Chuột Logitech MX Master 3S",
        price: 2490000,
        inStock: false,
      },
      {
        id: Date.now(),
        name: "Bàn phím Keychron K6",
        price: 2190000,
        inStock: true,
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
  }, [products]);

  const handleAdd = (name: string, price: number, inStock: boolean) => {
    setProducts((prev) => [...prev, { id: Date.now(), name, price, inStock }]);
  };

  const handleToggle = (id: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleDelete = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const [pageSize, setPageSize] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1); 
  }, [pageSize, products.length]);

  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [products, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <ProductForm onAdd={handleAdd} />
      <ProductTable
        products={pageItems}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
      <Pagination
        total={products.length}
        pageSize={pageSize}
        currentPage={currentPage}
        onPageChange={(p) => setCurrentPage(p)}
        onPageSizeChange={(n) => setPageSize(n)}
      />
    </div>
  );
}
