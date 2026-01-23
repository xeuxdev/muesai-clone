import Link from "next/link";
import React from "react";

export function Navbar() {
  return (
    <nav className="h-auto w-full bg-[#010101] p-6 md:py-4 md:px-12 lg:px-[80px]">
      <div className="w-full h-5 md:h-9 relative z-40 flex items-center justify-between">
        <div className="flex items-center">
          <Link aria-label="Go to Home Page" href="/">
            <div className="w-fit flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M12 4.04717H7.93412V0H4.03765C4.03765 2.23585 2.23059 4.04717 0 4.04717V7.95283H4.03765V12H7.93412C7.93412 9.76415 9.76941 7.95283 12 7.95283V4.04717Z"
                  fill="#FFF"
                ></path>
              </svg>
              <div
                className="font-urbanist font-bold"
                style={{
                  color: "#FFF",
                  fontSize: "30px",
                  lineHeight: "1",
                  //   "text-box-trim": "trim-both",
                  //   "text-box-edge": "ex alphabetic",
                }}
              >
                mues
              </div>
            </div>
          </Link>
        </div>
        <div className="md:hidden">
          <button aria-label="Open mobile menu" className="focus:outline-none">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.5 7.5H17.5"
                stroke="white"
                strokeLinecap="round"
              ></path>
              <path
                d="M2.5 12.5H17.5"
                stroke="white"
                strokeLinecap="round"
              ></path>
            </svg>
          </button>
        </div>
        <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
          <ul className="flex gap-x-2 text-sm leading-4 tracking-[0.14px] text-white">
            <li className="relative">
              <Link
                aria-label="Go to /# page"
                className="h-8 flex items-center px-4 py-2 rounded-full text-package-sm hover:bg-[rgba(248,248,248,0.12)] w-auto min-w-max whitespace-nowrap text-nowrap  "
                href="/#"
              >
                Product
              </Link>
            </li>
            <li className="relative">
              <Link
                aria-label="Go to /# page"
                className="h-8 flex items-center px-4 py-2 rounded-full text-package-sm hover:bg-[rgba(248,248,248,0.12)] w-auto min-w-max whitespace-nowrap text-nowrap  "
                href="/#"
              >
                Use Cases
              </Link>
            </li>
            <li className="relative">
              <Link
                aria-label="Go to /# page"
                className="h-8 flex items-center px-4 py-2 rounded-full text-package-sm hover:bg-[rgba(248,248,248,0.12)] w-auto min-w-max whitespace-nowrap text-nowrap  "
                href="/#"
              >
                Company
              </Link>
            </li>
            <li className="relative">
              <Link
                aria-label="Go to /# page"
                className="h-8 flex items-center px-4 py-2 rounded-full text-package-sm hover:bg-[rgba(248,248,248,0.12)] w-auto min-w-max whitespace-nowrap text-nowrap  "
                href="/#"
              >
                Resources
              </Link>
            </li>
          </ul>
        </div>
        <div className="hidden md:flex items-center space-x-2">
          <a
            href="https://cal.com/mues-ai/demo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a demo"
            className="h-9 px-4 py-2.5 flex items-center justify-center rounded-xl text-package-sm bg-white hover:bg-[#FBFBFB] active:bg-[#F7F7F7] text-black"
          >
            Book a demo
          </a>
        </div>
      </div>
    </nav>
  );
}
