"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    img: "/CommentsFAQ/images/faqCard1.webp",
    width: 72,
    height: 72,
    title: "Your cursor is more powerful now",
    desc: "Mues transform old-school default cursor with AI agent. The only company that provides this.",
  },
  {
    img: "/CommentsFAQ/images/faqCard2.webp",
    width: 149,
    height: 139,
    title: "Cursor stopped, Ask AI popped up",
    desc: "All experience designed to fit every growth motion. And engage every user.",
  },
  {
    img: "/CommentsFAQ/images/faqCard3.webp",
    width: 371,
    height: 123,
    title: "Users write prompt as human language",
    desc: "Users can ask the agent to explain, navigate, find, click, type, or all of these. As if asking a friend.",
  },
  {
    img: "/CommentsFAQ/images/faqCard4.webp",
    width: 371,
    height: 123,
    title: "After the enter, magic happens, boom!",
    desc: "Agent start to perform like a power user. It completes all steps based on the user prompt.",
  },
  {
    img: "/CommentsFAQ/images/faqCard5.webp",
    width: 368,
    height: 86,
    title: "Agent complete all steps based on the prompt",
    desc: "That's it! Users watch the flow, learn from agent. No need to onboarding popups or support ticket.",
  },
];

export function HowItWorks() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={container}
      className="relative max-w-[1168px] mx-auto mt-24 mb-[112px] md:mt-[148px] md:mb-[220px] min-h-[100vh]"
    >
      <div
        className="sticky top-[calc(50vh-148px)] 
        flex flex-col md:flex-row md:justify-between
        gap-y-8 md:gap-y-0
        gap-x-0 md:gap-x-12 lg:gap-x-24
        h-auto md:max-h-[344px]"
      >
        <div className="w-full flex-1 max-w-[600px] flex flex-col gap-y-4 md:gap-y-6 items-center md:items-start text-center md:text-start">
          <div className="flex justify-center items-center px-3 py-2 rounded-xl w-fit border bg-white border-[rgba(0,137,255,0.25)] ">
            <span className="text-center text-[14px] font-normal leading-[17px] text-primary-blue ">
              HOW IT WORKS
            </span>
          </div>
          <h3
            className="text-primary-black
      font-rethinkSans font-semibold 
      text-[30px] leading-[40px] tracking-[0.3px] 
      md:text-[56px] md:leading-[68px] md:tracking-[0.56px]
    "
          >
            Details matter.
          </h3>
          <div className="text-[#474645] text-[22px] font-light leading-[38px] tracking-[-0.4px]">
            <p>
              We are changing the software interaction to create a world where
              software adapts to humans, not humans to software!
            </p>
          </div>
          <a
            href="https://cal.com/mues-ai/demo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a demo"
            className="rounded-xl cursor-pointer w-fit hidden md:inline-block"
          >
            <div
              className="w-[154px] h-12 rounded-xl flex justify-center items-center bg-black
    hover:bg-[#17181A] active:bg-[#262728]"
            >
              <div
                className="w-[calc(100%-2px)] h-[calc(100%-2px)] px-[19px] py-[13px] rounded-[11px] text-center 
    flex items-center gap-x-2 
    shadow-[0px_3px_8px_0px_rgba(0,0,0,0.15)] 
    outline-[1px] outline-offset-[-1px] outline-[rgba(255,255,255,0.12)]
    bg-gradient-to-b from-[#252525] to-[#17181A] 
         hover:from-[#323232] hover:to-[#17181A] 
         active:from-[#484848] active:to-[#262728]
    justify-between"
              >
                <span
                  className="text-white font-openRunde text-[14px] font-medium 
    leading-[17px] tracking-[0.14px] whitespace-nowrap
    w-fit"
                >
                  Book a demo
                </span>
                <span
                  className="w-[17px] h-[17px] flex items-center justify-center 
    py-[0.5px] px-[4.5px] rounded-[3px] 
    bg-[rgba(255,255,255,0.10)]"
                >
                  <span
                    className="text-[rgba(255,255,255,0.75)] text-center 
    text-[11px] font-normal leading-[16px] tracking-[0.11px]"
                  >
                    B
                  </span>
                </span>
              </div>
            </div>
          </a>
        </div>
        <div className="relative w-full min-w-0 max-w-[400px] md:flex-1 md:max-w-[472px] h-[362px] md:h-[344px] overflow-hidden mx-auto md:mx-0">
          {steps.map((step, i) => (
            <Card
              key={i}
              step={step}
              i={i}
              progress={scrollYProgress}
              total={steps.length}
            />
          ))}
        </div>
      </div>
      <div className="h-[350vh] -z-10"></div>
    </section>
  );
}

function Card({
  step,
  i,
  progress,
  total,
}: {
  step: (typeof steps)[0];
  i: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const rangeStart = (i - 1) / (total - 1);
  const rangeEnd = i / (total - 1);

  // For the first card (i=0), we start visible (1). For others, we interpolate.
  // Using a trick: animate i=0 from 1 to 1.
  const opacity = useTransform(
    progress,
    [rangeStart, rangeEnd],
    [i === 0 ? 1 : 0, 1],
  );
  const y = useTransform(
    progress,
    [rangeStart, rangeEnd],
    [i === 0 ? 0 : 100, 0],
  );

  return (
    <motion.div
      className="absolute w-full h-auto flex flex-col gap-y-6"
      style={{
        zIndex: i,
        opacity,
        y,
        backgroundColor: "white", // ensure opaque stack
      }}
    >
      <div className="w-full min-w-0 max-w-[400px] md:max-w-[472px] h-[224px] rounded-3xl bg-[#FBFBFB] flex justify-center items-center">
        <img
          alt={step.title}
          loading="lazy"
          width={step.width}
          height={step.height}
          className="object-contain"
          style={{
            width: `${step.width}px`,
            height: `${step.height}px`,
          }}
          src={step.img}
        />
      </div>
      <div className="max-w-[424px] h-auto flex flex-col gap-y-3 mx-auto">
        <p className="text-[#222] text-[18px] font-normal leading-[24px]">
          {step.title}
        </p>
        <p className="h-auto text-[#777] font-light text-base leading-[26px] md:text-[18px] md:leading-[30px]">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}
