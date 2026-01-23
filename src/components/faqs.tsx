"use client";

import React, { useState } from "react";
import clsx from "clsx";

const FAQ_ITEMS = [
  {
    question: "What is Mues AI and how does it work for our users?",
    answer:
      "Mues AI is an agentic AI that turns every user’s cursor into an AI-powered companion, right inside your SaaS product. End users simply prompt their AI cursor in plain language—asking for tasks, navigation, or help and the AI cursor answers their questions or takes action for them. Whether it’s filling out forms, creating an item, exploring features, or completing multi-step workflows, AI cursor handles any task just like a human would. There’s no need for users to learn the product or hunt for instructions; Mues AI listens, understands, and acts instantly. This gives every user a personalized, effortless experience from day one, allowing them to unlock the full value of your product with ease.",
  },
  {
    question: "Why should product teams choose Mues AI?",
    answer:
      "Traditional onboarding tools are often ignored by users—they’re too generic, so users miss your product’s real value or take weeks to reach the “aha” moment. When they need help, users don’t want to search knowledge bases or wait for support; they want immediate answers and action. Mues AI’s AI-powered cursor delivers personalized onboarding and 24/7 instant support, right inside your app. Users can simply ask for help or guidance in plain language, and Mues AI takes action for them. No manuals, no endless docs, no waiting. This means your users get value faster, stay engaged, and never feel stuck by helping your product stand out where it matters most.",
  },
  {
    question: "How does Mues AI differ from standard onboarding tools?",
    answer:
      "Traditional onboarding tools use static walkthroughs or tooltips. Mues AI offers a fully AI-driven cursor that listens to users’ natural prompts, answers questions, performs actions, and adapts instantly by delivering live, context-aware help, automation, and onboarding 24/7.",
  },
  {
    question: "Which tasks can Mues AI execute inside our product?",
    answer:
      "Mues AI can perform anything a human can do on your product. It can fill out forms, click buttons, select options, create, delete, or update items, and handle any in-app process—just like a real user. Whether it’s onboarding, navigating features, or completing complex workflows, Mues AI takes action on the user's behalf, making every task simpler and faster.",
  },
  {
    question: "How does Mues AI learn our product’s interface?",
    answer:
      "Mues AI learns by directly interacting with your SaaS application's live interface—navigating workflows, interpreting on-screen elements, and referencing your product documentation. Its agentic AI maps out actions as a power user would, allowing it to onboard and assist your end users without manual scripting or configuration.",
  },
  {
    question: "What happens when we update or change our product?",
    answer:
      "Whenever you ship updates or new features, Mues AI automatically re-explores your interface and refreshes its internal understanding. This means all automations, onboarding flows, and guidance adapt seamlessly—your end users always get real-time, accurate support with no manual adjustment from your team.",
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="w-full">
      <div
        onClick={onClick}
        className="w-full h-auto p-6 bg-[#FCFCFC] rounded-xl inline-flex justify-between items-center gap-x-3 lg:gap-x-12 cursor-pointer"
      >
        <div className="w-full flex flex-col text-[#211D1D] text-[18px] font-normal leading-[24px]">
          <h4 className="min-h-8 w-full flex items-center">{question}</h4>
          <div
            className={clsx(
              "grid transition-all duration-500 ease-in-out overflow-hidden",
              isOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            )}
          >
            <p className="overflow-hidden text-8e8e8e text-[14px] font-light leading-6 tracking-[0.14px] mt-2">
              {answer}
            </p>
          </div>
        </div>
        <svg
          className={clsx(
            "self-start transition-transform duration-300",
            isOpen ? "rotate-45 text-[#8e8e8e]" : "text-[#0089ff]",
          )}
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M6 12h12M12 18V6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div id="faq">
      <div className="max-w-[1168px] mb-24 lg:my-[148px] mx-auto flex flex-col items-start gap-6 lg:flex-row lg:justify-between">
        <h3
          className="text-center text-primary-black
      font-rethinkSans font-semibold 
      text-[30px] leading-[40px] tracking-[0.3px] 
      md:text-[56px] md:leading-[68px] md:tracking-[0.56px]
    "
        >
          FAQ
        </h3>
        <div className="w-full lg:w-[800px] inline-flex flex-col justify-start items-start gap-8">
          <div className="self-stretch flex flex-col justify-start items-start gap-2">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
          <div className="inline-flex justify-between items-center gap-2 cursor-pointer">
            <div className="text-primary-blue text-[16px] font-normal leading-[20px]">
              See more
            </div>
            <svg
              width="16"
              height="16"
              className=""
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.62012 3.95312L13.6668 7.99979L9.62012 12.0465"
                stroke="#0089FF"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M2.33325 8H13.5533"
                stroke="#0089FF"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
        </div>
      </div>
      <div className="max-w-[1168px] lg:h-37 flex flex-col min-[940px]:flex-row gap-4 md:gap-6 mx-auto">
        <div className="flex flex-col min-h-37 sm:max-h-37 sm:flex-row lg:inline-flex w-full lg:w-1/2 h-auto lg:h-full p-6 md:p-4 md:pe-0 lg:p-0 bg-[#07090B] rounded-2xl justify-start sm:justify-between items-center lg:pl-10 gap-5 transition-all group overflow-hidden">
          <div className="inline-flex flex-col justify-center items-start gap-2 lg:gap-3 relative -top-px">
            <h5
              className="text-white font-rethinkSans font-semibold leading-[30px] 
        text-[20px] tracking-[0.2px]
        lg:text-[24px] lg:tracking-[0.24px]"
            >
              Benefits for your product
            </h5>
            <p className="text-[#DDD] text-[16px] font-light leading-[20px]">
              Increased product adoption and onboarding
            </p>
          </div>
          <div className="flex justify-center items-center lg:h-full lg:w-auto">
            <img
              alt="benefits-for-product"
              loading="lazy"
              width="179"
              height="88"
              decoding="async"
              data-nimg="1"
              className="object-contain"
              // style="color:transparent"
              src="/CommentsFAQ/images/faqBottomImage1.webp"
            />
          </div>
        </div>
        <div className="flex flex-col min-h-37 sm:max-h-37 sm:flex-row lg:inline-flex w-full lg:w-1/2 h-auto lg:h-full p-6 md:p-4 md:pe-0 lg:p-0 bg-[#F8F8F8] rounded-2xl justify-start sm:justify-between items-center lg:pl-10 gap-5 transition-all group overflow-hidden">
          <div className="inline-flex flex-col justify-center items-start gap-2 lg:gap-3 relative -top-px">
            <h5
              className="text-primary-black font-rethinkSans font-semibold leading-[30px] 
        text-[20px] tracking-[0.2px]
        lg:text-[24px] lg:tracking-[0.24px]"
            >
              Benefits for your users
            </h5>
            <p className="text-[#777] text-[16px] font-light leading-[20px]">
              More productive, satisfied and pro
            </p>
          </div>
          <div className="flex justify-center items-center lg:h-full lg:w-auto">
            <img
              alt="benefits-for-users"
              loading="lazy"
              width="180"
              height="160"
              decoding="async"
              data-nimg="1"
              className="object-contain lg:scale-110 -rotate-7"
              // style="color:transparent"
              src="/CommentsFAQ/images/faqBottomImage2.webp"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
