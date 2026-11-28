"use client";

import { useContext } from "react";

import useFilters from "@/features/products/hooks/use-filters";
import { FiltersContext } from "@/features/products/providers/filters.provider";

import CardComponent from "@/components/ui/card/card.component";

import styles from "./brand-filter.module.css";

const options = ["سامسونگ", "شیائومی", "اپل"];

export default function BrandFilterComponent() {
  const { dispatchFilters, filters } = useFilters();

  const select = filters.brand ?? "";

  function buttonClickHandler(value) {
    dispatchFilters({
      type: "updated_filter",
      key: "brand",
      value,
    });
  }

  function buttonClickRemoveHandler() {
    dispatchFilters({
      type: "removed_filter",
      key: "brand",
    });
  }

  return (
    <CardComponent>
      <h3>برند</h3>

      <ul className={styles["brand-filter"]}>
        <li>
          <button
            type="button"
            onClick={buttonClickRemoveHandler}
            className={select === "" ? styles.active : ""}
          >
            همه
          </button>
        </li>

        {options.map((brand) => (
          <li key={brand}>
            <button
              type="button"
              onClick={() => buttonClickHandler(brand)}
              className={select === brand ? styles.active : ""}
            >
              {brand}
            </button>
          </li>
        ))}
      </ul>
    </CardComponent>
  );
}
