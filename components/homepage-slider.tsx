"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Slide = { title?: string; text?: string; image?: string; link?: string };

export default function HomepageSlider({ slides }: { slides: Slide[] }) {
  return <Swiper className="homepage-slider" modules={[Autoplay, Pagination]} autoplay={{ delay: 4500, disableOnInteraction: false }} pagination={{ clickable: true }}>{slides.map((slide, index) => <SwiperSlide key={`${slide.title}-${index}`}><article className="slider-slide" style={slide.image ? { backgroundImage: `linear-gradient(90deg, rgba(13,13,13,.94), rgba(13,13,13,.42)), url(${slide.image})` } : undefined}><div><h3>{slide.title}</h3><p>{slide.text}</p>{slide.link && <Link href={slide.link} className="text-link">Citește mai mult →</Link>}</div></article></SwiperSlide>)}</Swiper>;
}