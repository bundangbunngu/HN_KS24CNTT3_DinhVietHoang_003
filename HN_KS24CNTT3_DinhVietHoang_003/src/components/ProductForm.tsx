import React, { useState } from "react";

type Props = {
  onAdd: (name: string, price: number, inStock: boolean) => void;
};

export default function ProductForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<string>("");
  const [inStock, setInStock] = useState(true);

  const handleSubmit = () => {
    const p = Number(price);
    if (!name.trim() || isNaN(p) || p < 0) {
      alert("Tên không được trống và giá phải là số không âm");
      return;
    }
    onAdd(name.trim(), p, inStock);
    setName("");
    setPrice("");
    setInStock(true);
  };

  return (
    <div className="bg-white max-w-5xl mx-auto mt-6 rounded-xl shadow p-5">
      <div className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
        <span className="text-xl">➕</span>
        <span>Thêm sản phẩm mới</span>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          className="border rounded-lg px-3 py-2 flex-1 min-w-[220px] outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Giá (đ)"
          className="border rounded-lg px-3 py-2 w-44 outline-none"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <label className="inline-flex items-center gap-2 select-none">
          <input
            type="checkbox"
            className="w-4 h-4 accent-blue-600"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
          />
          <span>Còn hàng</span>
        </label>
        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Thêm
        </button>
      </div>
    </div>
  );
}
