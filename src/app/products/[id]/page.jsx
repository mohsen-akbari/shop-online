import React from "react";

import { cookies } from "next/headers";

import ProductDetailComponent from "@/features/products/components/product-detail/Product-Detail.component";

import NotFoundShop from "../not-found";

import styles from "./page.module.css";

export default async function Page({ params }) {
  const { id } = await params;
  const cookieStore = cookies();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const apiUrl = new URL(`/api/products/${id}`, baseUrl);

  try {
    const res = await fetch(apiUrl.href, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      throw new Error("ارتباط با سرور دچار مشکل شده است");
    }

    const product = await res.json();
    return (
      <>
        {product === null ? (
          <NotFoundShop />
        ) : (
          <ProductDetailComponent product={product} id={id} />
        )}
      </>
    );
  } catch (error) {
    return <p className={styles.error}>{error.message}</p>;
  }
}
