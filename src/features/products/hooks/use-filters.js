"use client";

import { useContext } from "react";

import { FiltersContext } from "../context/filters.context.jsx";

export default function useFilters() {
  const context = useContext(FiltersContext);

  if (!context) {
    throw new Error("useFilters باید درون FiltersProviders قرار بگیرد");
  }

  return context;
}
