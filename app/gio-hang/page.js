"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { auth } from "../../lib/firebase";
import { getCartKey, readCart, writeCart } from "../../lib/cart";
import { onAuthStateChanged } from "firebase/auth";

export default function CartPage() {
  const [activeCart, setActiveCart] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const cart = activeCart?.items ?? [];

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      const key = getCartKey(user);
      setActiveCart({ key, items: readCart(key) });
    });
  }, []);

  const vnd = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  const updateCart = (updateItems) => {
    const key = activeCart?.key;
    if (!key || key !== getCartKey(auth.currentUser)) return;

    try {
      const items = updateItems(readCart(key));
      writeCart(key, items);
      setActiveCart({ key, items });
    } catch (error) {
      console.error("Lỗi cập nhật giỏ hàng:", error);
      alert("Không thể cập nhật giỏ hàng. Bạn thử lại nhé.");
    }
  };

  const increaseQuantity = (id) => {
    updateCart((items) => items.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id) => {
    updateCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      updateCart((items) => items.filter((item) => item.id !== id));
      setRemovingId((currentId) => currentId === id ? null : currentId);
    }, 220);
  };

  const toggleSelectItem = (id) => {
    updateCart((items) => items.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const toggleSelectAll = () => {
    updateCart((items) => {
      const allSelected = items.every((item) => item.selected);
      return items.map((item) => ({ ...item, selected: !allSelected }));
    });
  };

  const clearCart = () => {
    if (window.confirm("Bạn có chắc là muốn xóa tất cả sản phẩm trong giỏ hàng không?")) {
      updateCart(() => []);
    }
  };

  const total = cart.reduce(
    (sum, item) =>
      item.selected ? sum + Number(item.price) * Number(item.quantity) : sum,
    0
  );

  return (
    <main className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Giỏ hàng</h1>

          <div className="flex gap-3">

            <Link
              href="/"
              className="rounded-xl border border-black/10 bg-white px-4 py-2 transition hover:bg-black/5 active:scale-95"
            >
              ← Về trang chủ
            </Link>
          </div>
        </div>

        {!activeCart ? (
          <div className="rounded-xl bg-white p-6">Đang tải giỏ hàng…</div>
        ) : cart.length === 0 ? (
          <div className="rounded-xl bg-white p-6">
            <p>Chưa có sản phẩm trong giỏ hàng</p>
          </div>
        ) : (
          <>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition duration-200 hover:shadow-md ${
                    removingId === item.id
                      ? "scale-[0.98] opacity-0 translate-x-4"
                      : "scale-100 opacity-100 translate-x-0"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={() => toggleSelectItem(item.id)}
                    className="h-5 w-5 cursor-pointer rounded border-black/20 accent-black"
                  />

                  <Image
                    src={item.image || "/hisu-logo.png"}
                    alt={item.name || ""}
                    width={96}
                    height={96}
                    unoptimized
                    className="h-24 w-24 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-gray-600">{vnd(item.price)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="h-9 w-9 rounded-xl bg-[#f1efe9] transition hover:bg-black/10 active:scale-95"
                    >
                      -
                    </button>

                    <span className="min-w-[30px] text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="h-9 w-9 rounded-xl bg-[#f1efe9] transition hover:bg-black/10 active:scale-95"
                    >
                      +
                    </button>
                  </div>

                  <div className="w-28 text-right font-semibold">
                    {vnd(item.price * item.quantity)}
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-xl bg-red-500 px-3 py-2 text-white transition hover:bg-red-600 active:scale-95"
                  >
                    Xóa
                  </button>
                </div>
              ))}
            </div>
            <div className="sticky bottom-4 mt-6 rounded-2xl border border-black/10 bg-white/95 p-5 shadow-lg backdrop-blur">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-5">
                  <label className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f6f2] px-4 py-3">
                    <input
                      type="checkbox"
                      checked={cart.every((item) => item.selected)}
                      onChange={toggleSelectAll}
                      className="h-5 w-5 cursor-pointer rounded border-black/20 accent-black"
                    />
                    <span className="text-sm font-medium">Chọn tất cả</span>
                  </label>

                  <button
                    onClick={clearCart}
                    className="rounded-2xl bg-red-500 px-4 py-3 text-white transition hover:bg-red-600 active:scale-95"
                  >
                    Xóa tất cả
                  </button>
                </div>

                <div className="text-right">
                  <p className="mb-3 text-xl font-bold">Tổng: {vnd(total)}</p>

                  <Link
                    href="/dat-hang"
                    className="inline-block rounded-2xl bg-black px-6 py-3 text-white transition hover:opacity-90 active:translate-y-[1px] active:scale-[0.98]"
                  >
                    Tiếp tục đặt hàng
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}