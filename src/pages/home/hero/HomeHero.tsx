import { memo } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import luxury from "../../../assets/luxury.jpg";
import car3 from "../../../assets/tesla.jpg"; 
import car2 from "../../../assets/cars.jpg"; 

const HomeHero = () => {
  const slides = [
    {
      id: 1,
      img: luxury,
      title: "Luxury Cars",
      desc: "Drive your dream car today",
    },
    {
      id: 2,
      img: car2,
      title: "Affordable Cars",
      desc: "Quality cars at the best price",
    },
    {
      id: 3,
      img: car3,
      title: "Electric Cars",
      desc: "Future of driving starts now",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-4 gap-10">
        <div className="md:w-1/2 text-left">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Our Amazing Cars
          </h1>
          <p className="text-gray-700 mb-6 max-w-md">
            Discover the latest models with incredible performance and style.
            Find the perfect car that fits your lifestyle.
          </p>
          <Link
            to="/cars"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
          >
            Browse Cars
          </Link>
        </div>
        <div className="md:w-1/2 w-full">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            className="rounded-2xl shadow-lg"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative h-[350px] w-full">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white rounded-2xl">
                    <h2 className="text-2xl font-bold mb-2">{slide.title}</h2>
                    <p className="text-sm">{slide.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default memo(HomeHero);
