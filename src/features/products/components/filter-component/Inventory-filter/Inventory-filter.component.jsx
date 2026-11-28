"use client";

import { useContext } from "react";

import useFilters from "@/features/products/hooks/use-filters";
import { FiltersContext } from "@/features/products/providers/filters.provider";

import RadioFilterComponent from "../../../../../components/ui/radio-filter/radio-filter.component";

export default function InventoryFilterComponent() {
  const { filters, dispatchFilters } = useFilters();

  const changeHandler = (value) => {
    dispatchFilters({ type: "updated_filter", key: "Inventory", value });
  };

  return (
    <RadioFilterComponent
      title="موجودی کالا"
      name="Inventory"
      options={[
        { value: "همه کالا ها", label: "همه کالا ها" },
        { value: "کالای موجود", label: "کالای موجود" },
      ]}
      value={filters.Inventory}
      onChange={changeHandler}
    />
  );
}
