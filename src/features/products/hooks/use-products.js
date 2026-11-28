"use client";

import { useContext } from "react";

import { ProductsContext } from "../contexts/products/products.context";

export default function useProducts() {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("useProducts باید درون FilterProviders قرار بگیرد");
  }

  return context;
}
