import React from "react";

type Props = {
  total: number;
  pageSize: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export default function Pagination({
  total,
  pageSize,
  currentPage,
  onPageChange,
  onPageSizeChange,
}: Props) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <div className="max-w-5xl mx-auto mt-4 flex items-center justify-between">
      <div className="flex items-center gap-2 text-gray-600">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className="px-3 py-1 border rounded bg-gray-100"
        >
          {"<"}
        </button>
        <div className="flex items-center gap-1">
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={
                "px-3 py-1 border rounded " +
                (currentPage === p ? "bg-white" : "bg-gray-100")
              }
            >
              {p}
            </button>
          ))}
        </div>
        <button
          onClick={() => onPageChange(Math.min(pageCount, currentPage + 1))}
          className="px-3 py-1 border rounded bg-gray-100"
        >
          {">"}
        </button>
      </div>

      <div className="text-gray-600 flex items-center gap-3">
        <span>Tổng: {total} sản phẩm</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {[3, 5, 10].map((n) => (
            <option key={n} value={n}>
              {n} / page
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
