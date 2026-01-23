export function SecuritySection() {
  return (
    <div className="relative w-full h-[860px] lg:h-[750px]">
      <img
        alt="Hero Two"
        loading="lazy"
        decoding="async"
        data-nimg="fill"
        className="object-cover w-full h-full -z-10"
        style={{
          position: "absolute",
          height: "100%",
          width: "100%",
          left: "0",
          top: "0",
          right: "0",
          bottom: "0",
          color: "transparent",
        }}
        src="/images/bghero2-1512.webp"
      />
      <div className="w-full h-full flex flex-col justify-between pt-12 pb-6 lg:pt-0 lg:pb-0 lg:flex-row items-center">
        <div className="w-full flex justify-center lg:justify-start px-6 sm:px-9 md:px-12 lg:px-0 lg:w-1/2 lg:pl-[72px] xl:pl-[124px]">
          <div className="flex flex-col gap-4 lg:gap-6 w-full lg:w-[322px]">
            <div className="flex justify-center items-center px-3 py-2 rounded-xl w-fit border bg-transparent border-[rgba(255,255,255,0.25)] ">
              <span className="text-center text-[14px] font-normal leading-[17px] text-[rgba(255,255,255,0.75)] ">
                SECURITY
              </span>
            </div>
            <h3 className="text-white font-rethinkSans text-[30px] font-normal leading-[40px] tracking-[0.3px] lg:text-[56px] lg:leading-[68px] lg:tracking-[0.56px]">
              Blinded and compliant.
            </h3>
            <p className="text-[#DDD] font-light tracking-[-0.3px] text-[18px] lg:text-[22px] leading-[32px] lg:leading-[38px]">
              We design with data privacy, information security, and legal
              compliance at the very top of our priorities.
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 min-w-[360px] min-h-[360px] px-4 lg:px-0 flex justify-center items-center lg:relative lg:top-1.25 lg:left-[74px] ">
          <img
            alt="gdpr-soc2-iso-safeData"
            loading="lazy"
            width="360"
            height="360"
            decoding="async"
            data-nimg="1"
            className="object-cover "
            style={{ color: "transparent" }}
            src="/images/bghore2-pieces.webp"
          />
        </div>
      </div>
    </div>
  );
}
