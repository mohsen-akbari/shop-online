"use client";

import React, { useRef } from "react";

import Image from "next/image";

import img1 from "@/../public/images/banner/banner-slider-1.webp";
import img2 from "@/../public/images/banner/banner-slider-2.png";
import img3 from "@/../public/images/banner/banner-slider-3.webp";
import img4 from "@/../public/images/banner/banner-slider-4.png";
import img5 from "@/../public/images/banner/banner-slider-5.webp";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import MingcuteArrowLeftLine from "@/icons/MingcuteArrowLeftLine";
import MingcuteArrowRightLine from "@/icons/MingcuteArrowRightLine";

import styles from "./banner-slider.module.css";

export default function BannerSliderComponent() {
  const swiperRef = useRef(null);

  const handleSlide = (direction) => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.autoplay.stop();

    if (direction === "next") {
      swiper.slideNext(600);
    } else {
      swiper.slidePrev(600);
    }

    swiper.autoplay.start();
  };

  return (
    <div className={styles["my-swiper"]}>
      <Swiper
        dir="rtl"
        loop={true}
        loopPreventsSliding={false}
        centeredSlides={true}
        slidesPerGroup={1}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        speed={600}
        grabCursor={true}
        pagination={{
          clickable: true,
        }}
        slidesPerView={1}
        spaceBetween={0}
        breakpoints={{
          0: {
            slidesPerView: 1.08,
            spaceBetween: 8,
          },
          480: {
            slidesPerView: 1.1,
            spaceBetween: 5,
          },
          768: {
            slidesPerView: 1.12,
            spaceBetween: 12,
          },
          1024: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
        }}
        modules={[Pagination, Autoplay]}
        className={styles.swiper}
      >
        {[img1, img2, img3, img4, img5].map((image, index) => (
          <SwiperSlide key={index} className={styles["swiper-slide"]}>
            <Image
              src={image}
              alt={`بنر فروشگاه ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 1432px"
              className={styles["banner-image"]}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles["custom-navigation"]}>
        <button type="button" onClick={() => handleSlide("prev")}>
          <MingcuteArrowRightLine color="#4f4f4f" />
        </button>

        <button type="button" onClick={() => handleSlide("next")}>
          <MingcuteArrowLeftLine color="#4f4f4f" />
        </button>
      </div>
    </div>
  );
}
