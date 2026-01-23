import React from "react";

export function PreviewSection() {
  return (
    <div className="relative w-full max-w-[1512px] mx-auto p-3 sm:p-12 lg:p-24">
      <div className="">
        <div className="absolute w-[calc(100vw)] h-px top-0 left-1/2 -translate-x-[50vw] bg-[#EBEBEB]"></div>
        <div className="absolute w-[calc(100vw)] h-px bottom-0 left-1/2 -translate-x-[50vw] bg-[#EBEBEB]"></div>
        <div className="absolute w-px bg-[#EBEBEB] left-0 -top-6 -bottom-6 sm:-top-9 sm:-bottom-9 md:-top-12 md:-bottom-12 lg:-top-18 lg:-bottom-18"></div>
        <div className="absolute w-px bg-[#EBEBEB] right-0 -top-6 -bottom-6 sm:-top-9 sm:-bottom-9 md:-top-12 md:-bottom-12 lg:-top-18 lg:-bottom-18"></div>
        <div className="absolute -top-3 left-0 w-px h-6 bg-[#AAA]"></div>
        <div className="absolute top-0 -left-3 w-6 h-px bg-[#AAA]"></div>
        <div className="absolute -top-3 right-0 w-px h-6 bg-[#AAA]"></div>
        <div className="absolute top-0 -right-3 w-6 h-px bg-[#AAA]"></div>
        <div className="absolute -bottom-3 left-0 w-px h-6 bg-[#AAA]"></div>
        <div className="absolute bottom-0 -left-3 w-6 h-px bg-[#AAA]"></div>
        <div className="absolute -bottom-3 right-0 w-px h-6 bg-[#AAA]"></div>
        <div className="absolute bottom-0 -right-3 w-6 h-px bg-[#AAA]"></div>
      </div>
      <div className="relative z-20 w-full h-full mx-auto ">
        <img
          alt="User Cursor Photo"
          loading="lazy"
          width="1174"
          height="665"
          decoding="async"
          data-nimg="1"
          className="w-full h-auto object-contain drop-shadow-[0px_0px_4px_rgba(140,151,172,0.20)]"
          style={{ color: "transparent", width: "100%", height: "auto" }}
          src="/images/userCursor.webp"
        />
      </div>
    </div>
  );
}
