export function FeaturesSection() {
  return (
    <>
      <div className="flex flex-col items-center gap-4 md:gap-6 max-w-[1168px] mt-24 md:mt-32 lg:mt-[200px] mb-12 md:mb-18 lg:mb-24 mx-auto">
        <div className="flex justify-center items-center px-3 py-2 rounded-xl w-fit border bg-white border-[rgba(0,137,255,0.25)] ">
          <span className="text-center text-[14px] font-normal leading-[17px] text-primary-blue ">
            MEET MUES AI
          </span>
        </div>
        <h2
          className="max-w-xl text-center text-primary-black
      font-rethinkSans font-semibold 
      text-[30px] leading-[40px] tracking-[0.3px] 
      md:text-[56px] md:leading-[68px] md:tracking-[0.56px]
    "
        >
          A new kind of <br /> software interaction.
        </h2>
        <p className="subHeadingsDescription w-full max-w-[576px] text-center">
          Mues onboards your users, helps them use your product, and reduces
          churn with lower support effort.
        </p>
      </div>
      <div className="flex flex-col max-w-[1168px] mx-auto gap-24 md:gap-[200px] mb-24 md:mb-[148px]">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-18 xl:gap-[120px] items-center justify-between w-full h-auto xl:h-[500px]">
          <div
            className="
        flex flex-col
        w-full md:w-auto md:flex-1
        md:min-w-[347px] md:max-w-[448px] 
        h-auto gap-6 md:gap-8
      "
            style={{ order: 1 }}
          >
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-3 md:gap-4">
                <p
                  className="text-[14px] font-medium leading-[20px] tracking-[-0.09px]"
                  style={{ color: "#0089FF" }}
                >
                  Onboarding
                </p>
                <h2 className="w-full md:max-w-[448px] h-auto text-black-121212 font-sfPro font-medium text-[26px] leading-[32px] md:text-[42px] md:leading-[48px] whitespace-pre-line">
                  Transform your user{"\n"}onboarding experience
                </h2>
              </div>
              <p className="w-full text-[#474645] font-light text-base leading-[26px] md:text-[18px] md:leading-[30px]">
                Mues act like a power user and onboard your users. Users learn
                from the agent. So, support tickets and time-to-value reduce.
              </p>
              <div className="flex flex-col items-start gap-4">
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#0089FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#0089FF" }}
                  >
                    Live Onboarding
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#0089FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#0089FF" }}
                  >
                    Adaptive Learning
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#0089FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#0089FF" }}
                  >
                    Contextual Feature Discovery
                  </span>
                </span>
              </div>
            </div>
            <button className="inline-flex flex-row gap-3 items-center w-fit rounded-[4px] cursor-pointer hover:ring-1 hover:ring-offset hover:ring-[#f2f0ed] hover:ring-offset-12 hover:ring-offset-white">
              <div className="flex w-[85px] h-12 justify-center items-center rounded relative">
                <img
                  alt="Modular Part 1"
                  loading="lazy"
                  width="340"
                  height="192"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover rounded cursor-pointer"
                  style={{ color: "transparent" }}
                  sizes="100%"
                  src="/ModularParts/images/modularPartsVideo1.avif"
                />
                <img
                  alt="video svg"
                  loading="lazy"
                  width="15"
                  height="16"
                  decoding="async"
                  data-nimg="1"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ color: "transparent" }}
                  src="/svg/play.svg"
                />
              </div>
              <div className="flex flex-col items-start gap-1 rounded">
                <span className="text-black-121212 text-[15px] font-normal leading-[22px]">
                  Live Onboarding in Action
                </span>
                <span className="text-[#4A443F]/50 text-[13px] font-normal leading-[18px] tracking-[-0.13px]">
                  Watch the video
                </span>
              </div>
            </button>
          </div>
          <div
            className="
          w-full max-w-[400px] md:max-w-[600px] 
          aspect-[345/286] lg:aspect-[600/500]
          rounded-xl md:rounded-3xl
          bg-[#FBFBFB]
          p-6 md:p-8 xl:p-12 
          overflow-hidden
          flex items-center justify-center md:flex-1
          flex-shrink-0
        "
            style={{ order: 2 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                alt="Modular Part 1"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="object-contain"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  color: "transparent",
                }}
                sizes="(max-width: 768px) 352px, 504px"
                src="/ModularParts/images/ModularPart1.avif"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-18 xl:gap-[120px] items-center justify-between w-full h-auto xl:h-[500px]">
          <div
            className="
        flex flex-col
        w-full md:w-auto md:flex-1
        md:min-w-[347px] md:max-w-[448px] 
        h-auto gap-6 md:gap-8
      "
            style={{ order: 2 }}
          >
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-3 md:gap-4">
                <p
                  className="text-[14px] font-medium leading-[20px] tracking-[-0.09px]"
                  style={{ color: "#1FC16B" }}
                >
                  Product Adoption
                </p>
                <h2 className="w-full md:max-w-[448px] h-auto text-black-121212 font-sfPro font-medium text-[26px] leading-[32px] md:text-[42px] md:leading-[48px] whitespace-pre-line">
                  Boost product adoption{"\n"}and reduce churn
                </h2>
              </div>
              <p className="w-full text-[#474645] font-light text-base leading-[26px] md:text-[18px] md:leading-[30px]">
                Users face difficulties. They need support. These moments are
                very critical for a product. Product adoption may increase or
                churn may occur. Mues prevents churn by instantly solving the
                user&apos;s need.
              </p>
              <div className="flex flex-col items-start gap-4">
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#1FC16B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#1FC16B" }}
                  >
                    Proactive
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#1FC16B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#1FC16B" }}
                  >
                    Personalized
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#1FC16B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#1FC16B" }}
                  >
                    Behavior-Driven Suppport
                  </span>
                </span>
              </div>
            </div>
            <button className="inline-flex flex-row gap-3 items-center w-fit rounded-[4px] cursor-pointer hover:ring-1 hover:ring-offset hover:ring-[#f2f0ed] hover:ring-offset-12 hover:ring-offset-white">
              <div className="flex w-[85px] h-12 justify-center items-center rounded relative">
                <img
                  alt="Modular Part 2"
                  loading="lazy"
                  width="340"
                  height="192"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover rounded cursor-pointer"
                  style={{ color: "transparent" }}
                  sizes="100%"
                  src="/ModularParts/images/modularPartsVideo2.avif"
                />
                <img
                  alt="video svg"
                  loading="lazy"
                  width="15"
                  height="16"
                  decoding="async"
                  data-nimg="1"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ color: "transparent" }}
                  src="/svg/play.svg"
                />
              </div>
              <div className="flex flex-col items-start gap-1 rounded">
                <span className="text-black-121212 text-[15px] font-normal leading-[22px]">
                  Churn Prevention with Mues
                </span>
                <span className="text-[#4A443F]/50 text-[13px] font-normal leading-[18px] tracking-[-0.13px]">
                  Watch the video
                </span>
              </div>
            </button>
          </div>
          <div
            className="
          w-full max-w-[400px] md:max-w-[600px] 
          aspect-[345/286] lg:aspect-[600/500]
          rounded-xl md:rounded-3xl
          bg-[#FBFBFB]
          p-6 md:p-8 xl:p-12 
          overflow-hidden
          flex items-center justify-center md:flex-1
          flex-shrink-0
        "
            style={{ order: 1 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                alt="Modular Part 2"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="object-contain"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  color: "transparent",
                }}
                sizes="(max-width: 768px) 352px, 504px"
                src="/ModularParts/images/ModularPart2.avif"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-18 xl:gap-[120px] items-center justify-between w-full h-auto xl:h-[500px]">
          <div
            className="
        flex flex-col
        w-full md:w-auto md:flex-1
        md:min-w-[347px] md:max-w-[448px] 
        h-auto gap-6 md:gap-8
      "
            style={{ order: 1 }}
          >
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-3 md:gap-4">
                <p
                  className="text-[14px] font-medium leading-[20px] tracking-[-0.09px]"
                  style={{ color: "#FF8447" }}
                >
                  Insights
                </p>
                <h2 className="w-full md:max-w-[448px] h-auto text-black-121212 font-sfPro font-medium text-[26px] leading-[32px] md:text-[42px] md:leading-[48px] whitespace-pre-line">
                  Discover insights{"\n"}from user journeys
                </h2>
              </div>
              <p className="w-full text-[#474645] font-light text-base leading-[26px] md:text-[18px] md:leading-[30px]">
                Users enter prompts. These are the voice of instant problems.
                Mues solves these issues. And your team discovered potential
                improvements from journeys.
              </p>
              <div className="flex flex-col items-start gap-4">
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#FF8447"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#FF8447" }}
                  >
                    Journeys &amp; Analytics
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#FF8447"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#FF8447" }}
                  >
                    Decrease Support Cost
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#FF8447"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#FF8447" }}
                  >
                    Real-Time Problem Resolution
                  </span>
                </span>
              </div>
            </div>
            <button className="inline-flex flex-row gap-3 items-center w-fit rounded-[4px] cursor-pointer hover:ring-1 hover:ring-offset hover:ring-[#f2f0ed] hover:ring-offset-12 hover:ring-offset-white">
              <div className="flex w-[85px] h-12 justify-center items-center rounded relative">
                <img
                  alt="Modular Part 3"
                  loading="lazy"
                  width="340"
                  height="192"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover rounded cursor-pointer"
                  style={{ color: "transparent" }}
                  sizes="100%"
                  src="/ModularParts/images/modularPartsVideo3.avif"
                />
                <img
                  alt="video svg"
                  loading="lazy"
                  width="15"
                  height="16"
                  decoding="async"
                  data-nimg="1"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ color: "transparent" }}
                  src="/svg/play.svg"
                />
              </div>
              <div className="flex flex-col items-start gap-1 rounded">
                <span className="text-black-121212 text-[15px] font-normal leading-[22px]">
                  Insights from Journeys
                </span>
                <span className="text-[#4A443F]/50 text-[13px] font-normal leading-[18px] tracking-[-0.13px]">
                  Watch the video
                </span>
              </div>
            </button>
          </div>
          <div
            className="
          w-full max-w-[400px] md:max-w-[600px] 
          aspect-[345/286] lg:aspect-[600/500]
          rounded-xl md:rounded-3xl
          bg-[#FBFBFB]
          p-6 md:p-8 xl:p-12 
          overflow-hidden
          flex items-center justify-center md:flex-1
          flex-shrink-0
        "
            style={{ order: 2 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                alt="Modular Part 3"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="object-contain"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  color: "transparent",
                }}
                sizes="(max-width: 768px) 352px, 504px"
                src="/ModularParts/images/ModularPart3.avif"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-18 xl:gap-[120px] items-center justify-between w-full h-auto xl:h-[500px]">
          <div
            className="
        flex flex-col
        w-full md:w-auto md:flex-1
        md:min-w-[347px] md:max-w-[448px] 
        h-auto gap-6 md:gap-8
      "
            style={{ order: 2 }}
          >
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-3 md:gap-4">
                <p
                  className="text-[14px] font-medium leading-[20px] tracking-[-0.09px]"
                  style={{ color: "#7D52F4" }}
                >
                  Easy to integrate
                </p>
                <h2 className="w-full md:max-w-[448px] h-auto text-black-121212 font-sfPro font-medium text-[26px] leading-[32px] md:text-[42px] md:leading-[48px] whitespace-pre-line">
                  Seamlessly integrate{"\n"}with your product
                </h2>
              </div>
              <p className="w-full text-[#474645] font-light text-base leading-[26px] md:text-[18px] md:leading-[30px]">
                The fastest way to integrate an AI agent to your product. Built
                to be frictionless for developers. Take your script, add to your
                product and that&apos;s it.
              </p>
              <div className="flex flex-col items-start gap-4">
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#7D52F4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#7D52F4" }}
                  >
                    Plug and Play
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#7D52F4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#7D52F4" }}
                  >
                    Branded
                  </span>
                </span>
                <span className="flex space-x-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 26 26"
                    fill="none"
                    className="w-[26px] h-[26px]"
                  >
                    <path
                      d="M4.33325 14.0833L9.74992 19.5L21.6666 6.5"
                      stroke="#7D52F4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-[17px] font-normal leading-[26px]"
                    style={{ color: "#7D52F4" }}
                  >
                    Autonomously Learns
                  </span>
                </span>
              </div>
            </div>
            <button className="inline-flex flex-row gap-3 items-center w-fit rounded-[4px] cursor-pointer hover:ring-1 hover:ring-offset hover:ring-[#f2f0ed] hover:ring-offset-12 hover:ring-offset-white">
              <div className="flex w-[85px] h-12 justify-center items-center rounded relative">
                <img
                  alt="Modular Part 4"
                  loading="lazy"
                  width="340"
                  height="192"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover rounded cursor-pointer"
                  style={{ color: "transparent" }}
                  sizes="100%"
                  src="/ModularParts/images/modularPartsVideo4.avif"
                />
                <img
                  alt="video svg"
                  loading="lazy"
                  width="26"
                  height="26"
                  decoding="async"
                  data-nimg="1"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ color: "transparent" }}
                  src="/ModularParts/svg/modularVideoArrowRight.svg"
                />
              </div>
              <div className="flex flex-col items-start gap-1 rounded">
                <span className="text-black-121212 text-[15px] font-normal leading-[22px]">
                  See our Developers page
                </span>
                <span className="text-[#4A443F]/50 text-[13px] font-normal leading-[18px] tracking-[-0.13px]">
                  Go to the page
                </span>
              </div>
            </button>
          </div>
          <div
            className="
          w-full max-w-[400px] md:max-w-[600px] 
          aspect-[345/286] lg:aspect-[600/500]
          rounded-xl md:rounded-3xl
          bg-[#FBFBFB]
          p-6 md:p-8 xl:p-12 
          overflow-hidden
          flex items-center justify-center md:flex-1
          flex-shrink-0
        "
            style={{ order: 1 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                alt="Modular Part 4"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="object-contain"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  color: "transparent",
                }}
                sizes="(max-width: 768px) 352px, 504px"
                src="/ModularParts/images/ModularPart4.avif"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-4/5 max-w-[1024px] h-[1px] bg-[#EBEBEB] mx-auto"></div>
    </>
  );
}
