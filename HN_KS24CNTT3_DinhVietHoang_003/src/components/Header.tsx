import React from "react";

export default function Header() {
  return (
    <div className="bg-blue-600 text-white py-8 shadow-md rounded-b-3xl">
      <div className="max-w-5xl mx-auto px-4 flex items-center gap-3">
        <div className="text-4xl">📦</div>
        <h1 className="text-3xl font-extrabold">Quản lý Sản phẩm</h1>
      </div>
    </div>
  );
}
