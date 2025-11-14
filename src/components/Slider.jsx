import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Slider() {
  const sliderRef = useRef(null);

  const SLIDES = [
    { id: 1, name: "Groceries", link: "/groceries" },
    { id: 2, name: "Fruits & Vegetables", link: "/fruits" },
    { id: 3, name: "Snacks & Beverages", link: "/snacks" },
    { id: 4, name: "Bakery", link: "/bakery" },
    { id: 5, name: "Dairy & Eggs", link: "/dairy" },
    { id: 6, name: "Household", link: "/household" },
    { id: 7, name: "Personal Care", link: "/personal-care" },
    { id: 8, name: "Beauty Products", link: "/beauty" },
    { id: 9, name: "Pet Supplies", link: "/pets" },
    { id: 10, name: "Baby Essentials", link: "/baby" },
  ];

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="relative w-full max-w-full lg:w-100">
      {/* Left Arrow */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded hover:bg-gray-200 z-10"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>

      {/* Slider Container */}
      <div
        ref={sliderRef}
        className="flex gap-3 px-2 sm:px-4 overflow-x-auto scrollbar scroll-smooth snap-x snap-mandatory"
      >
        {SLIDES.map((slide) => (
          <Link
            key={slide.id}
            to={slide.link}
            className="shrink-0 px-4 sm:px-5 py-2 bg-purple-700 text-white font-medium rounded hover:bg-purple-800 transition whitespace-nowrap snap-start"
          >
            {slide.name}
          </Link>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded hover:bg-gray-200 z-10"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>
    </div>
  );
}
