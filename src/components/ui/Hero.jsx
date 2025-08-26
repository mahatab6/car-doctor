"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import banner1 from "../../assets/images/banner/1.jpg";
import banner5 from "../../assets/images/banner/5.jpg";
import Image from "next/image";

export default function Hero() {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      <SwiperSlide>
        <div className="w-[1200px] mx-auto">
          <div className="flex justify-center">
            <div className="relative">
              {/* Banner Image */}
              <Image height={600} width={1200} src={banner1} alt="Car Banner" />

              {/* Overlay */}
              <div className="absolute top-0  w-full h-full bg-black/50 flex justify-end items-center ">
                <div className=" text-white px-6 text-right">
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    Affordable <br /> Price For Car <br /> Servicing
                  </h1>
                  <p className="text-lg md:text-xl mt-4">
                    There are many variations of passages available, but <br />
                    the majority have suffered alteration in some form
                  </p>

                  {/* Buttons */}
                  <div className="mt-6 flex gap-4 justify-end">
                    <button className="px-6 py-3 text-lg font-bold bg-orange-500 hover:bg-orange-600 rounded-lg transition">
                      Discover More
                    </button>
                    <button className="px-6 py-3 text-lg font-bold border border-white hover:bg-white hover:text-black rounded-lg transition">
                      Latest Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[1200px] mx-auto">
          <div className="flex justify-center">
            <div className="relative">
              {/* Banner Image */}
              <Image height={600} width={1200} src={banner5} alt="Car Banner" />

              {/* Overlay */}
              <div className="absolute top-0  w-full h-full bg-black/50 flex items-center ">
                <div className=" text-white px-6 ">
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    Auto <br /> Repair  <br /> Service
                  </h1>
                  <p className="text-lg md:text-xl mt-4">
                    Auto Repair Workshop has a dedicated service <br />
                   trained Engineers and technicians operation to ensure satisfactory service.
                  </p>

                  {/* Buttons */}
                  <div className="mt-6 flex gap-4 ">
                    <button className="px-6 py-3 text-lg font-bold bg-orange-500 hover:bg-orange-600 rounded-lg transition">
                      Discover More
                    </button>
                    <button className="px-6 py-3 text-lg font-bold border border-white hover:bg-white hover:text-black rounded-lg transition">
                      Latest Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
