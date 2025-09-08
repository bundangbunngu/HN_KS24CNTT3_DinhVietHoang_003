import type { Product } from "../types";
import { formatVND } from "../utils/format";
import React from "react";
type Props = {
  products: Product[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

const StatusPill = ({ inStock }: { inStock: boolean }) => {
  return (
    <span
      className={
        "px-3 py-1 rounded-full text-sm " +
        (inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600")
      }
    >
      {inStock ? "Còn hàng" : "Hết hàng"}
    </span>
  );
};

export default function ProductTable({ products, onToggle, onDelete }: Props) {
  return (
    <div className="bg-white max-w-5xl mx-auto mt-6 rounded-xl shadow">
      <div className="px-5 pt-5 pb-3 flex items-center gap-2 text-gray-700 font-semibold">
        <span>🧾</span>
        <span>Danh sách sản phẩm</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 text-left">Tên sản phẩm</th>
              <th className="p-3 text-left">Giá</th>
              <th className="p-3 text-left">Trạng thái</th>
              <th className="p-3 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">
                  <span
                    className={
                      "text-gray-800 " +
                      (p.inStock ? "font-medium" : "line-through opacity-50")
                    }
                  >
                    {p.name}
                  </span>
                </td>
                <td className="p-3">
                  <span className="text-emerald-600 font-semibold">
                    {formatVND(p.price)}
                  </span>
                </td>
                <td className="p-3">
                  <StatusPill inStock={p.inStock} />
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onToggle(p.id)}
                      className="px-3 py-1 rounded-lg text-blue-700 bg-blue-100 hover:bg-blue-200"
                    >
                      Đánh dấu
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="px-3 py-1 rounded-lg text-red-700 bg-red-100 hover:bg-red-200"
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td className="p-4 text-gray-500" colSpan={4}>
                  Chưa có sản phẩm nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
