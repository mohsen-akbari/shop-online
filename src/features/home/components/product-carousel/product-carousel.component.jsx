import { cookies } from "next/headers";

import ProductSliderComponent from "../product-slider/product-slider.component";

export default async function ProductCarouselComponent({ title, url, brand }) {
  try {
    // دریافت Cookie کاربر
    const cookieStore = cookies();

    // تشخیص آدرس سرور در محیط‌های مختلف
    // const baseUrl =
    //   process.env.NEXT_PUBLIC_SITE_URL ||
    //   (process.env.VERCEL_URL
    //     ? `https://${process.env.VERCEL_URL}`
    //     : "http://localhost:3000");

    // ساخت آدرس کامل API
    // const apiUrl = new URL(url, baseUrl);

    // دریافت محصولات
    const response = await fetch(url, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(result?.error || "دریافت محصولات با مشکل مواجه شد");
    }

    const result = await response.json();
    const products = result.products;

    if (!Array.isArray(products)) {
      throw new Error("ساختار محصولات معتبر نیست");
    }

    return (
      <ProductSliderComponent title={title} products={products} brand={brand} />
    );
  } catch (error) {
    console.error("Carousel Error:", error);

    return (
      <p>
        در حال حاضر امکان دریافت محصولات وجود ندارد. لطفاً بعداً دوباره تلاش
        کنید.
      </p>
    );
  }
}
