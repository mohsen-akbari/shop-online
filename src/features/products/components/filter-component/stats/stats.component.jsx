"use client";

import { useContext } from "react";

import { ProductsContext } from "@/app/products/providers/products/products.provider";

import styles from "./stats.module.css";
import useProducts from "@/features/products/hooks/use-products";

export default function StatsComponent() {
  const { products } = useProducts();

  return (
    <div className={styles.stats}>
      {products.length?.toLocaleString()} نتیجه
    </div>
  );
}
