export function StepsSection() {
  return (
    <>
      <div className="flex flex-col items-center gap-4 w-full md:gap-6 max-w-[464px] mt-24 md:mt-30 lg:mt-[148px] mb-16 md:mb-20 lg:mb-24 mx-auto">
        <div className="flex justify-center items-center px-3 py-2 rounded-xl w-fit border bg-white border-[rgba(0,137,255,0.25)] ">
          <span className="text-center text-[14px] font-normal leading-[17px] text-primary-blue ">
            PLUG AND PLAY
          </span>
        </div>
        <h3
          className="w-full text-center max-w-[1168px] text-primary-black
      font-rethinkSans font-semibold 
      text-[30px] leading-[40px] tracking-[0.3px] 
      md:text-[56px] md:leading-[68px] md:tracking-[0.56px]
    "
        >
          Deploys in less <br /> than 5 minutes.
        </h3>
        <p className="w-full text-center subHeadingsDescription">
          Innovate without worrying about steep learning curves or complex
          integration costs.
        </p>
      </div>
      <div className="__variable_fa4cc9 relative w-full max-w-[1512px] h-auto mx-auto p-6 md:p-10 lg:p-16 ">
        <div className="">
          <div className="absolute w-[calc(100vw)] h-[1px] top-0 left-1/2 -translate-x-[50vw] bg-[#EBEBEB]"></div>
          <div className="absolute w-[calc(100vw)] h-[1px] bottom-0 left-1/2 -translate-x-[50vw] bg-[#EBEBEB]"></div>
          <div className="absolute w-px bg-[#EBEBEB] left-0 -top-6 -bottom-6 sm:-top-9 sm:-bottom-9 md:-top-12 md:-bottom-12 lg:-top-18 lg:-bottom-18"></div>
          <div className="absolute w-px bg-[#EBEBEB] right-0 -top-6 -bottom-6 sm:-top-9 sm:-bottom-9 md:-top-12 md:-bottom-12 lg:-top-18 lg:-bottom-18"></div>
          <div className="absolute -top-3 left-0 w-[1px] h-6 bg-[#AAA]"></div>
          <div className="absolute top-0 -left-3 w-6 h-[1px] bg-[#AAA]"></div>
          <div className="absolute -top-3 right-0 w-[1px] h-6 bg-[#AAA]"></div>
          <div className="absolute top-0 -right-3 w-6 h-[1px] bg-[#AAA]"></div>
          <div className="absolute -bottom-3 left-0 w-[1px] h-6 bg-[#AAA]"></div>
          <div className="absolute bottom-0 -left-3 w-6 h-[1px] bg-[#AAA]"></div>
          <div className="absolute -bottom-3 right-0 w-[1px] h-6 bg-[#AAA]"></div>
          <div className="absolute bottom-0 -right-3 w-6 h-[1px] bg-[#AAA]"></div>
        </div>
        <div className="w-full h-auto flex flex-col gap-y-12 gap-x-4">
          <div className="w-full h-auto flex flex-wrap flex-col lg:flex-row gap-y-12 lg:gap-4">
            <div className="flex-1 md:min-w-[350px] lg:min-w-[450px]">
              <div className="inline-flex flex-col gap-6 max-w-[482px]">
                <div className="flex flex-col gap-4 max-w-[352px]">
                  <p className="text-[#777] text-[14px] font-normal leading-[20px] tracking-[-0.09px]">
                    Step 1
                  </p>
                  <h3 className="h-auto text-black-121212 font-sfPro text-[32px] lg:text-[42px] font-medium leading-8 lg:leading-[48px]">
                    Customize your
                    <br />
                    AI cursor agent
                  </h3>
                </div>
                <img
                  alt="Step 1 Image"
                  loading="lazy"
                  width="500"
                  height="196"
                  decoding="async"
                  data-nimg="1"
                  className="object-contain w-full h-auto max-w-[500px] max-h-[196px] min-w-[200px] min-h-[98px] "
                  //   style="color:transparent"
                  src="/Steps/images/step1image.webp"
                />
              </div>
            </div>
            <div className="flex-1 md:min-w-[350px] lg:min-w-[588px]">
              <div className="flex flex-col gap-8 lg:min-w-[588px] max-w-[588px]">
                <div className="flex flex-col gap-4 w-fit max-w-[378px]">
                  <p className="text-[#777] text-[14px] font-normal leading-[20px] tracking-[-0.09px]">
                    Step 2
                  </p>
                  <h3 className="h-auto text-black-121212 font-sfPro text-[32px] lg:text-[42px] font-medium leading-8 lg:leading-[48px]">
                    Train your agent <br className="block lg:hidden" /> with{" "}
                    <br className="hidden lg:block" /> your knowledge
                  </h3>
                </div>
                <div className="inline-flex w-full flex-row flex-wrap gap-3 justify-center md:justify-between">
                  <div className="w-[138px] lg:flex-1 lg:max-w-[138px] h-[172px] rounded-2xl border border-[#EEE] bg-[#FFF] p-4 flex flex-col justify-between items-center">
                    <div className="w-fit h-[72px] inline-flex items-center">
                      <img
                        alt="Step 2 Card 1"
                        loading="lazy"
                        width="71"
                        height="58"
                        decoding="async"
                        data-nimg="1"
                        className="object-contain"
                        // style="color:transparent"
                        src="/Steps/svg/step2card1.svg"
                      />
                    </div>
                    <p className="h-12 inline-flex items-center text-[#222] text-center text-[18px] font-normal leading-normal">
                      Website
                    </p>
                  </div>
                  <div className="w-[138px] lg:flex-1 lg:max-w-[138px] h-[172px] rounded-2xl border border-[#EEE] bg-[#FFF] p-4 flex flex-col justify-between items-center">
                    <div className="w-fit h-[72px] inline-flex items-center">
                      <img
                        alt="Step 2 Card 2"
                        loading="lazy"
                        width="91"
                        height="75"
                        decoding="async"
                        data-nimg="1"
                        className="object-contain"
                        // style="color:transparent"
                        src="/Steps/svg/step2card2.svg"
                      />
                    </div>
                    <p className="h-12 inline-flex items-center text-[#222] text-center text-[18px] font-normal leading-normal">
                      Knowledge Base
                    </p>
                  </div>
                  <div className="w-[138px] lg:flex-1 lg:max-w-[138px] h-[172px] rounded-2xl border border-[#EEE] bg-[#FFF] p-4 flex flex-col justify-between items-center">
                    <div className="w-fit h-[72px] inline-flex items-center">
                      <img
                        alt="Step 2 Card 3"
                        loading="lazy"
                        width="47"
                        height="32"
                        decoding="async"
                        data-nimg="1"
                        className="object-contain"
                        // style="color:transparent"
                        src="/Steps/svg/step2card3.svg"
                      />
                    </div>
                    <p className="h-12 inline-flex items-center text-[#222] text-center text-[18px] font-normal leading-normal">
                      Tutorial Videos
                    </p>
                  </div>
                  <div className="w-[138px] lg:flex-1 lg:max-w-[138px] h-[172px] rounded-2xl border border-[#EEE] bg-[#FFF] p-4 flex flex-col justify-between items-center">
                    <div className="w-fit h-[72px] inline-flex items-center">
                      <img
                        alt="Step 2 Card 4"
                        loading="lazy"
                        width="70"
                        height="32"
                        decoding="async"
                        data-nimg="1"
                        className="object-contain"
                        // style="color:transparent"
                        src="/Steps/svg/step2card4.svg"
                      />
                    </div>
                    <p className="h-12 inline-flex items-center text-[#222] text-center text-[18px] font-normal leading-normal">
                      Internal Files
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-auto lg:h-[320px] flex flex-col gap-y-6 gap-x-4 lg:flex-row lg:items-center ">
            <div className="w-full flex lg:block">
              <div className="flex flex-col gap-8 max-w-[320px] translate-y-[-4px]">
                <div className="flex flex-col gap-4 max-w-[320px]">
                  <p className="text-[#777] text-[14px] font-normal leading-[20px] tracking-[-0.09px]">
                    Step 3
                  </p>
                  <h3 className="h-auto text-black-121212 font-sfPro text-[32px] lg:text-[42px] font-medium leading-8 lg:leading-[48px]">
                    Get your script and deploy easily
                  </h3>
                </div>
                <a
                  href="https://cal.com/mues-ai/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get started"
                  className="rounded-xl cursor-pointer "
                >
                  <div
                    className="w-[154px] h-12 rounded-xl flex justify-center items-center bg-black
    hover:bg-[#17181A] active:bg-[#262728]"
                  >
                    <div
                      className="w-[calc(100%-2px)] h-[calc(100%-2px)] px-[19px] py-[13px] rounded-[11px] text-center 
    flex justify-center items-center gap-x-2 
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
                        Get started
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
                          G
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="w-full lg:block ">
              <div className="lg:min-w-[400px] translate-y-[3px] rounded-xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_2px_0_rgba(0,0,0,0.04)] overflow-hidden flex w-full md:w-auto max-w-[588px] flex-col justify-center items-start">
                <div className="w-full h-12 flex items-center justify-between p-4 rounded-t-md border-b border-b-[#EBEBEB] bg-[#FAFAFA]">
                  <div className="inline-flex gap-x-2.5">
                    <img
                      alt="typescript logo"
                      loading="lazy"
                      width="14"
                      height="17"
                      decoding="async"
                      data-nimg="1"
                      className="object-contain"
                      style={{ color: "transparent" }}
                      src="/Steps/svg/typescript.svg"
                    />
                    <span className="text-[#666] font-Geist text-[14px] not-italic font-light tracking-[0.2px] leading-[17px]">
                      pages/master.html
                    </span>
                  </div>
                  <button className="flex items-center justify-center w-8 h-8 p-2 rounded-[5px] hover:bg-[rgba(200,200,200,0.2)] transition duration-200 ease-in-out cursor-pointer">
                    <img
                      alt="typescript logo"
                      loading="lazy"
                      width="16"
                      height="16"
                      decoding="async"
                      data-nimg="1"
                      className="object-contain"
                      style={{ color: "transparent" }}
                      src="/Steps/svg/codecoppy.svg"
                    />
                  </button>
                </div>
                <pre className="w-full px-5 py-6 bg-white rounded-b-md whitespace-pre-wrap text-[12px] font-normal leading-[18px] not-italic text-[#4E4E55]">
                  <code className="font-jetbrainMono">
                    <span className="text-[#a0a0a0] font-jetbrainMono tracking-[-0.04px]">
                      &lt;!--Mues Cursor Config &amp; Setup --&gt;
                    </span>
                    <br />
                    <span className="text-[#24292e]">&lt;script</span>{" "}
                    <span className="text-[#6f42c1]">id</span>
                    <span className="text-[#24292e]">=</span>
                    <span className="text-[#032f62]">
                      &apos;Mues-Config&apos;
                    </span>{" "}
                    <span className="text-[#6f42c1]">type</span>
                    <span className="text-[#24292e]">=</span>
                    <span className="text-[#032f62]">
                      &apos;application/json&apos;
                    </span>
                    <span className="text-[#24292e]">&gt;</span>
                    <br />
                    {"  "}
                    <span className="text-[#24292e]">{`{`}</span>
                    <br />
                    {"    "}
                    <span className="text-[#032f62]">&apos;apiUrl&apos;</span>
                    <span className="text-[#24292e]">:</span>{" "}
                    <span className="text-[#032f62]">
                      &apos;https://mues.ai/provider&apos;
                    </span>
                    <span className="text-[#24292e]">,</span>
                    <br />
                    {"    "}
                    <span className="text-[#032f62]">
                      &apos;activationMs&apos;
                    </span>
                    <span className="text-[#24292e]">:</span>{" "}
                    <span className="text-[#005cc5]">1000</span>
                    <br />
                    {"  "}
                    <span className="text-[#24292e]">{`}`}</span>
                    <br />
                    <span className="text-[#24292e]">&lt;/script&gt;</span>
                    <br />
                    <span className="text-[#24292e]">&lt;script</span>
                    <br />
                    {"  "}
                    <span className="text-[#6f42c1]">src</span>
                    <span className="text-[#24292e]">=</span>
                    <span className="text-[#032f62]">
                      &apos;https://cdn.mues.ai/mues-agent.min.js&apos;
                    </span>
                    <br />
                    {"  "}
                    <span className="text-[#6f42c1]">crossorigin</span>
                    <span className="text-[#24292e]">=</span>
                    <span className="text-[#032f62]">&apos;*&apos;</span>
                    <br />
                    <span className="text-[#24292e]">&gt;&lt;/script&gt;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1120px] md:max-w-[1088px] lg:max-w-[1296px] h-auto lg:h-[330px]  flex flex-col lg:flex-row justify-evenly items-center gap-12 lg:gap-x-[clamp(48px,48px,96px)] mt-[112px] md:mt-44 lg:mt-[220px] mx-auto mb-24 md:mb-32 lg:mb-[148px] px-6 md:px-10 lg:px-16">
        <div className="__variable_79d1d5 flex-1 max-w-[434px] h-auto lg:h-full flex flex-col justify-between items-center gap-8 lg:gap-12 ">
          <p className="w-full text-[#171717] text-center font-Fraunces font-normal tracking-[-0.1px] text-[18px] leading-[30px] lg:text-[20px] lg:leading-[28px]">
            Implementing Mues as our AI companion has reduced customer support
            tickets by 40% and improved user activation rates. It&apos;s like
            having an expert product guide available 24/7, allowing our team to
            focus on building new features rather than explaining existing ones.
          </p>
          <div className="inline-flex flex-col items-center gap-4">
            <img
              alt="Sarah Kendrick avatar"
              loading="lazy"
              width="48"
              height="48"
              decoding="async"
              data-nimg="1"
              className="rounded-full"
              style={{ color: "transparent" }}
              src="/CommentsFAQ/images/commentsAvatar1.webp"
            />
            <div className="flex flex-col items-center">
              <p className="text-[#171717] text-center text-[14px] font-normal leading-[20px]">
                Sarah Kendrick
              </p>
              <p className="text-[rgba(23,23,23,0.60)] text-center text-[13px] font-light leading-[20px]">
                Principal PM, Plaid
              </p>
            </div>
          </div>
        </div>
        <div className="w-4/5 h-[1px] lg:w-[1px] lg:h-[240px] bg-[#EBEBEB] self-center"></div>
        <div className="__variable_79d1d5 flex-1 max-w-[434px] h-auto lg:h-full flex flex-col justify-between items-center gap-8 lg:gap-12 ">
          <p className="w-full text-[#171717] text-center font-Fraunces font-normal tracking-[-0.1px] text-[18px] leading-[30px] lg:text-[20px] lg:leading-[28px]">
            Mues doesn&apos;t just answer user questions - it proactively guides
            them through complex workflows. Our product adoption metrics have
            improved across all segments while creating a more intuitive and
            unique experience.
          </p>
          <div className="inline-flex flex-col items-center gap-4">
            <img
              alt="Daniel Mehta avatar"
              loading="lazy"
              width="48"
              height="48"
              decoding="async"
              data-nimg="1"
              className="rounded-full"
              style={{ color: "transparent" }}
              src="/CommentsFAQ/images/commentsAvatar2.webp"
            />
            <div className="flex flex-col items-center">
              <p className="text-[#171717] text-center text-[14px] font-normal leading-[20px]">
                Daniel Mehta
              </p>
              <p className="text-[rgba(23,23,23,0.60)] text-center text-[13px] font-light leading-[20px]">
                Head of Product, Bright
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-4/5 max-w-[1024px] h-[1px] bg-[#EBEBEB] mx-auto hidden lg:block"></div>
    </>
  );
}
