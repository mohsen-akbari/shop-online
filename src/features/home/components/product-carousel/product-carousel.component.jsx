// import { cookies } from "next/headers";
// import ProductSliderComponent from "../product-slider/product-slider.component";
// export default async function ProductCarouselComponent({ title, url, brand }) {
//   try {
//     // دریافت Cookie کاربر
//     const cookieStore = cookies();
//     // دریافت محصولات
//     const response = await fetch(url, {
//       headers: {
//         Cookie: cookieStore.toString(),
//       },
//       cache: "no-store",
//     });
//     const result = await response.json();
//     if (!response.ok) {
//       throw new Error(result?.error || "دریافت محصولات با مشکل مواجه شد");
//     }
//     const products = result.products;
//     if (!Array.isArray(products)) {
//       throw new Error("ساختار محصولات معتبر نیست");
//     }
//     return (
//       <ProductSliderComponent title={title} products={products} brand={brand} />
//     );
//   } catch (error) {
//     console.error("Carousel Error:", error);
//     return (
//       <p>
//         در حال حاضر امکان دریافت محصولات وجود ندارد. لطفاً بعداً دوباره تلاش
//         کنید.
//       </p>
//     );
//   }
// }
import { cookies } from "next/headers";

import ProductSliderComponent from "../product-slider/product-slider.component";

export default async function ProductCarouselComponent({ title, url, brand }) {
  try {
    const cookieStore = cookies();

    const response = await fetch(url, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    });

    console.log("PRODUCT CAROUSEL DEBUG:", {
      brand,
      status: response.status,
      ok: response.ok,
      contentType: response.headers.get("content-type"),
      responseUrl: response.url,
    });

    const contentType = response.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      const body = await response.text();

      console.error("INVALID API RESPONSE:", {
        status: response.status,
        body: body.slice(0, 500),
      });

      throw new Error("پاسخ API از نوع JSON نیست");
    }

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result?.error || "دریافت محصولات با مشکل مواجه شد");
    }

    if (!Array.isArray(result.products)) {
      throw new Error("ساختار محصولات معتبر نیست");
    }

    console.log("API REQUEST DEBUG:", {
  requestedUrl: url,
  responseUrl: response.url,
  status: response.status,
  redirected: response.redirected,
  contentType: response.headers.get("content-type"),
});
    return (
      <ProductSliderComponent
        title={title}
        products={result.products}
        brand={brand}
      />
    );
  } catch (error) {
    console.error("CAROUSEL SERVER ERROR:", error);

    return (
      <p>
        در حال حاضر امکان دریافت محصولات وجود ندارد. لطفاً بعداً دوباره تلاش
        کنید.
      </p>
    );
  }
}
