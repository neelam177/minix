import React from "react";
import Image from "next/image";
import Interaction from "./Interaction";
const Who_we_are = () => {
  return (
    <div>
      <div className="h-screen max-w-[2560px] mx-auto">
        <div className="relative">
          <Interaction>
          <h1 className="text-[28px]  md:text-[38px] font-thin md:pt-[10vh] md:absolute md:left-[20vh] md:py-[3%] pl-3 md:pl-0 py-0">
            Who we are
          </h1>
          </Interaction>
        </div>
        <div className="w-full flex justify-end md:pt-[5%] pt-0">
          <div className="lg:w-[70%] w-full relative bg-[#FFE4E4] flex justify-between  landscape:lg:h-[66vh] portrait:lg:h-[55vh] h-[40vh] landscape:xl:h-[66vh]">
            <div className="md:mt-[7%] mt-[4%]  lg:pl-[21%] lg:text-left text-center p-5 lg:p-0">
              <Interaction>
              <h2 className="text-[24px]  md:text-[40px] md:leading-12 xl:text-[3vw] 2xl:text-[2.7vw] leading-8 xl:leading-[4vw] 2xl:leading-[3vw]  font-medium  pt-[2%] lg:pt-0 text-[rgb(204,89,89)]">
                Driven Together by <br className="lg:hidden" /> Excellence, Not
                Egos
              </h2>
              <p className="mt-[3%] 2xl:mt-[4%]  text-[1.7vh] md:text-[18px] lg:text-[1.6vw] 2xl:text-[1.4vw] text-[#CC5959] [color-scheme:light] font-light lg:text-left text-center mb-[2%] 2xl:mb-[5%] md:max-w-[80%] md:mx-auto  lg:mx-0">
                Our culture is built on collaboration, shared values, and a
                relentless pursuit of excellence. It's not about individual
                heroes - it's about the way we work together, and why that makes
                all the difference.
              </p>
              <div className="">
                <a
                  href="#"
                  className="flex justify-center lg:justify-start items-center gap-4 text-[rgb(204,89,89)]"
                >
                  <span className="text-base md:text-lg lg:text-xl 2xl:text-2xl">
                    Read our menifesto
                  </span>

                  <span className="button__icon-wrapper">
                    <svg
                      viewBox="0 0 14 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="button__icon-svg size-[14px] xl:size-[18px]"
                    >
                      <path
                        d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </span>
                </a>
              </div>
              </Interaction>
            </div>
            <div className="">
              <svg
                className="portrait:md:size-[110px] landscape:md:size-[132px] landscape:lg:size-[26vh]"
                viewBox="0 0 172 181"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.39997 0C3.33644 15.1036 0 31.5958 0 48.8673C0 121.347 58.7561 180.103 131.235 180.103C145.507 180.103 159.247 177.825 172.111 173.612V6.10352e-05H253.071L9.39997 0Z"
                  fill="#FFCFCF"
                ></path>
              </svg>
            </div>
            <div className="absolute md:left-[-13%]   md:top-[20%] bottom-[-38vh] md:border-0 left-1/2 -translate-x-1/2 ">
              <div className="relative w-[80vw] h-[44vh] md:w-[33vw] md:h-[68vh]  ">
                <Image
                  src="/hello.jpg"
                  alt="Hero Image"
                  fill
                  className=" object-cover rounded-[18px] z-[99999]  border-[2.3px] border-[#CC5959]"
                ></Image>
                <div className="absolute z-0 md:w-[17vw] w-[45vw] h-[25vh] lg:h-[40vh] md:h-[30vh] bottom-[-8%] md:top-[33%] left-[-8%]  rounded-[20px] bg-[#FFCFCF]"></div>
                <div className="absolute w-[10vh] h-[10vh] md:w-[120px] md:h-[120px] bottom-[-8%] md:top-[55vh] right-[3%] z-0 rounded-full bg-[#FFCFCF]"></div>
                <div className="absolute top-[7%] md:top-[10%] right-[-7%] md:right-[-8%] w-[30vw] h-[25vh] lg:w-[15vw] lg:h-[37vh] rounded-[20px] bg-[#FFCFCF] z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Who_we_are;
