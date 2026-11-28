"use client";

import { useContext, useEffect, useState } from "react";

import useFilters from "@/features/products/hooks/use-filters";
import { FiltersContext } from "@/features/products/providers/filters.provider";

import SelectComponent from "@/components/ui/select/select.component";

const options = [
  { value: "best", label: "بهترین" },
  { value: "worst", label: "بدترین" },
  { value: "cheapest", label: "ارزانترین" },
  { value: "expensive", label: "گران ترین" },
];

export default function SortComponent() {
  // const [selectedOption, setSelectedOption] = useState(options[0]);
  const { dispatchFilters } = useFilters();

  const handleChange = (selectedOption) => {
    dispatchFilters({
      type: "updated_filter",
      key: "sort",
      value: selectedOption,
    });
  };

  return (
    <SelectComponent
      floating
      title="مرتب‌سازی"
      options={options}
      selectedOption={options[0].value}
      onSelectedOptionChange={handleChange}
      // onIsOpenChange={false}
    />
  );
}
