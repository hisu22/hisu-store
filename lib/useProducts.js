"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export default function useProducts(sortByOrder = false) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeout;

    async function load() {
      try {
        const snapshot = await Promise.race([
          getDocs(collection(db, "products")),
          new Promise((_, reject) => {
            timeout = setTimeout(() => reject(new Error("product-load-timeout")), 15000);
          }),
        ]);
        if (snapshot.metadata?.fromCache && snapshot.empty) {
          throw new Error("products-unavailable-offline");
        }
        const data = snapshot.docs.map((document, index) => ({
          id: document.id,
          ...document.data(),
          ...(sortByOrder ? { sortOrder: document.data().sortOrder ?? index } : {}),
        }));
        if (sortByOrder) data.sort((a, b) => a.sortOrder - b.sortOrder);
        if (!cancelled) setProducts(data);
      } catch (cause) {
        console.error("Lỗi lấy sản phẩm:", cause);
        if (!cancelled) setError("Không thể tải sản phẩm. Bạn kiểm tra kết nối mạng rồi thử lại nhé.");
      } finally {
        clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [attempt, sortByOrder]);

  function retry() {
    setError(null);
    setLoading(true);
    setAttempt((value) => value + 1);
  }

  return { products, loading, error, retry };
}
