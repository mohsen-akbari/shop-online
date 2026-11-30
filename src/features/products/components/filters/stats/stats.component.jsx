"use client";

import useProducts from "@/features/products/hooks/use-products";

import styles from "./stats.module.css";

export default function StatsComponent() {
  const { products } = useProducts();

  return (
    <div className={styles.stats}>
      {products.length?.toLocaleString()} نتیجه
    </div>
  );
}
