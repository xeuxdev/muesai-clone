import React from "react";
import { Icons } from "./icons";

export function HeroSection() {
  return (
    <div className="relative z-10 w-full h-full p-6 pt-10 pb-6 md:px-8 md:py-12 lg:pb-[8.47vh] lg:px-20 lg:pt-[11.754vh] flex flex-col gap-6 lg:gap-0 justify-between">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12 xl:gap-15">
        <div className="w-fit flex-1 ">
          <div className="mb-6 max-w-fit">
            <h1 className="text-white font-rethinkSans font-bold leading-12 md:leading-16 lg:leading-[72px] tracking-[0.36px] md:tracking-[0.48px] lg:tracking-[0.56px] text-3xl xs:text-4xl sm:text-[40px] md:text-[48px] lg:text-[52px] xl:text-[56px] lg:whitespace-nowrap">
              Domain-specific
              <span className="block text-white font-instrumentSerif italic font-normal leading-12 lg:leading-[72px] tracking-[0.36px] lg:tracking-[0.56px] text-3xl xs:text-4xl sm:text-[40px] md:text-[48px] lg:text-[52px] xl:text-[56px] ">
                Product Use Agent
              </span>
            </h1>
          </div>
          <p className="max-w-[520px] text-[#CCC] font-light mt-2 md:mt-4 lg:mt-6  text-base leading-7 tracking-[0.16px] md:text-lg md:leading-8 md:tracking-[0.2px] lg:text-[20px] lg:leading-9 lg:tracking-[0.2px] font-inter">
            Users write a prompt, your AI agent performs actions (clicks, types,
            navigates, answers...) in your product.
          </p>
          <form className="max-w-[442px] flex flex-col items-center xs:flex-row xs:items-start gap-2 mt-4 md:mt-6 lg:mt-8">
            <input
              type="text"
              placeholder="yourproduct.com"
              className="w-full h-[48px] min-w-[130px] flex-1 rounded-xl border border-[#2A2A2A] bg-[#121212] px-4 pt-[15px] pb-[16px] text-[rgba(255,255,255,0.33)] font-Inter text-[14px] font-normal tracking-[0.14px] leading-[17px] hover:border-[#333] hover:text-[rgba(255,255,255,0.50)] focus:border-[#2A2A2A] focus:text-white focus:outline-none placeholder:text-[rgba(255,255,255,0.33)] placeholder:font-Inter placeholder:text-[14px] placeholder:tracking-[0.14px] placeholder:leading-[17px] placeholder:hover:text-[rgba(255,255,255,0.50)] [&amp;:not(:placeholder-shown)]:border-[#2A2A2A] [&amp;:not(:placeholder-shown)]:bg-[#121212] [&amp;:not(:placeholder-shown)]:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              //   value=""
            />
            <div className="flex flex-col gap-2 items-center">
              <button
                aria-label="Get a demo"
                className="rounded-xl cursor-pointer w-fit"
              >
                <div className="inline-flex py-[15px] px-5 justify-center items-center rounded-xl border border-[#F4F4F4] bg-white hover:bg-[linear-gradient(180deg,#FFF_0%,#FBFBFB_100%)] active:bg-[linear-gradient(180deg,#FBFBFB_0%,#F7F7F7_100%)] hover:border-[#EEE] active:border-[#EEE] shadow-[0px_1px_4px_0px_rgba(34,34,34,0.05)] min-w-fit shrink-0 w-fit h-auto gap-1">
                  <p className="text-[#17181A] text-center text-[14px] font-medium leading-4 whitespace-nowrap">
                    Get a demo
                  </p>
                  <span className="flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M4.45508 9.95998L7.71508 6.69998C8.10008 6.31498 8.10008 5.68498 7.71508 5.29998L4.45508 2.03998"
                        stroke="#17181A"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </div>
              </button>
              <p className="text-[rgba(255,255,255,0.66)] font-openRunde text-[11px] font-normal leading-normal tracking-[0.11px]">
                on your own product!
              </p>
            </div>
          </form>
        </div>
        <div className="w-full min-[530px]:w-[400px] md:w-5/12  flex-1 min-w-0 flex items-start justify-center">
          <video
            className="rounded-xl w-full aspect-[372/233] lg:max-w-[744px] lg:max-h-[466px] object-cover"
            style={{ width: "100%", height: "auto" }}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster="/videos/videoFirstFrame.webp"
          >
            <source src="/videos/mainVideo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      <div className="mt-auto">
        <p className="text-[rgba(255,255,255,0.40)] text-xs md:text-sm font-light leading-4 tracking-[0.11px] md:tracking-[0.14px] mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8 w-fit ">
          Compatible with all major LLM providers
        </p>
        <div className="w-full overflow-hidden lg:hidden">
          <div className="inline-flex whitespace-nowrap animate-marquee *:text-white *:opacity-40">
            <div className="mx-4 flex items-center justify-center">
              <Icons.openai width="107" height="32" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.claude width="100" height="22" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.grok width="79" height="30" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.deepseek width="119" height="26" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.gemini width="66" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.copilot width="84" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.mistral width="84" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.ollama width="83" height="30" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.openai width="83" height="30" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.grok width="79" height="30" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.deepseek width="119" height="26" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.gemini width="66" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.copilot width="84" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.mistral width="84" height="24" />
            </div>
            <div className="mx-4 flex items-center justify-center">
              <Icons.ollama width="83" height="30" />
            </div>
          </div>
        </div>
        <div className="w-fit h-8 hidden lg:flex items-center space-x-6 *:text-white *:opacity-40">
          <Icons.openai />
          <Icons.claude />
          <Icons.grok />
          <Icons.deepseek />
          <Icons.gemini width="66" height="24" />
          <Icons.copilot width="84" height="24" />
          <Icons.mistral width="84" height="24" />
          <Icons.ollama width="83" height="30" />
        </div>
      </div>
    </div>
  );
}
