import React from "react";
import Image from "next/image";
const About = () => {
  return (
    <div>
      <div className="">
        <div className="w-full flex justify-end relative pt-[5%]">
          <div className="lg:w-[70%] w-full relative bg-[#FFE4E4] flex justify-between  landscape:lg:h-[66vh] portrait:lg:h-[55vh] landscape:xl:h-[66vh]">
            <div className="mt-[4%] lg:pl-[21%] lg:text-left text-center p-5 lg:p-0">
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
                    {/* <svg
                    viewBox="0 0 14 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="button__icon-svg button__icon-svg--copy size-[14px] xl:size-[18px]"
                  >
                    <path
                      d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                      fill="currentColor"
                    ></path>
                  </svg> */}
                  </span>
                </a>
              </div>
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
          </div>
          <div className="md:w-[30%] absolute md:left-50 md:ml-30  left-1/2 -translate-x-1/2 md:top-25 -bottom-[45vh]">
            <div className="relative md:w-[446px] md:h-[400px] w-[80vw] h-[44vh] z-2 mt-10 rounded-[20px] border-[2.3px] border-[#CC5959]">
              <Image
                src="/hello.jpg"
                alt="Hero Image"
                fill
                className=" object-cover rounded-[18px]"
              ></Image>
            </div>
            <div className="absolute md:w-[17vw] w-[45vw] h-[25vh] lg:h-[40vh] md:h-[30vh] bottom-[-8%] left-[-8%]  rounded-[20px] bg-[#FFCFCF]"></div>
            <div className="absolute w-[10vh] h-[10vh] md:w-[120px] md:h-[120px] bottom-[-8%] right-[3%] z-1 rounded-full bg-[#FFCFCF]"></div>
            <div className="absolute top-[7%] right-[-7%] w-[30vw] h-[25vh] lg:w-[15vw] lg:h-[37vh] rounded-[20px] bg-[#FFCFCF]  z-1"></div>
          </div>
          {/* <div className="w-full  lg:ml-[7%]">
            <div className="absolute md:left-0 left-1/2 -translate-x-1/2 md:translate-x-0">
              <h1 className="text-[28px] md:text-[38px] font-thin bt-[10px] ">
                Who we are
              </h1>
              <div className="relative top-10">
                <div className="relative md:w-[446px] md:h-[400px] w-[80vw] h-[44vh] z-2 mt-10 rounded-[20px] border-[2.3px] border-[#CC5959]">
                  <Image
                    src="/hello.jpg"
                    alt="Hero Image"
                    fill
                    className="absolute object-cover rounded-[18px]"
                  ></Image>
                </div>
                <div className="absolute md:w-[17vw] w-[45vw] h-[25vh] lg:h-[40vh] md:h-[30vh] bottom-[-8%] left-[-8%]  rounded-[20px] bg-[#FFCFCF]"></div>
                <div className="absolute w-[10vh] h-[10vh] md:w-[120px] md:h-[120px] bottom-[-8%] right-[3%] z-1 rounded-full bg-[#FFCFCF]"></div>
                <div className="absolute top-[7%] right-[-7%] w-[30vw] h-[25vh] lg:w-[15vw] lg:h-[37vh] rounded-[20px] bg-[#FFCFCF]  z-1"></div>{" "}
              </div>
            </div>
          </div> */}
        </div>
         <div className="w-full flex justify-end relative pt-[15%]">
          <div className="lg:w-[70%] w-full bg-[rgb(255,241,224)] [color-scheme:light] appearance-none flex justify-between re landscape:lg:h-[66vh] portrait:lg:h-[55vh] landscape:xl:h-[66vh]">
            <div className="mt-[4%] lg:pl-[21%] lg:text-left text-center p-5 lg:p-0">
              <h2 className="text-[24px]  md:text-[40px] text-[rgb(167,152,93)] [color-scheme:light] appearance-none md:leading-12 xl:text-[3vw] 2xl:text-[2.7vw] leading-8 xl:leading-[4vw] 2xl:leading-[3vw]  font-medium  pt-[2%] lg:pt-0 ">
                Growing with Purpose{" "}
              </h2>
              <p className="mt-[3%] 2xl:mt-[4%] text-[rgb(167,152,93)] [color-scheme:light]  text-[1.7vh] md:text-[18px] lg:text-[1.6vw] 2xl:text-[1.4vw]  font-light lg:text-left text-center mb-[2%] 2xl:mb-[5%] md:max-w-[80%] md:mx-auto  lg:mx-0">
                Our curiosity extends beyond algorithms and analytics. We're
                committed to shaping a better, more responsible future
              </p>
              <div className="">
                <a
                  href="#"
                  className="flex justify-center text-[rgb(167,152,93)] [color-scheme:light] lg:justify-start items-center gap-4 "
                >
                  <span className="text-base md:text-lg lg:text-xl 2xl:text-2xl">
                    Learn about belonging{" "}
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
          </div>
          <div className="w-[30%] absolute md:left-0 left-1/2 -translate-x-1/2 md:translate-x-0 lg:ml-[7%]">
            <div className="absolute">
              <h1 className="text-[28px] md:text-[38px]  font-thin  ">
                Where we belong
              </h1>
              <div className="relative">
                <div className="relative md:w-[446px] md:h-[400px] w-[80vw] h-[44vh] z-2 mt-10 rounded-[20px] border-[2.3px] border-[#CC5959]">
                  <Image
                    src="/where_we_belong.jpg"
                    alt="Hero Image"
                    fill
                    className="absolute object-cover rounded-[18px]"
                  ></Image>
                </div>
                <div className="absolute md:w-[17vw] w-[45vw] h-[25vh] lg:h-[40vh] md:h-[30vh] bottom-[-8%] left-[-8%]  rounded-[20px]  bg-[rgb(255,223,184)] [color-scheme:light] appearance-none"></div>
                <div className="absolute size-[10vh] portrait:md:size-[150px] landscape:md:size-[120px] landscape:lg:size-[20vh] top-[-8%] left-[-7%] z-1 rounded-full  bg-[rgb(255,223,184)] [color-scheme:light] appearance-none"></div>
                <div className="absolute top-[30%] right-[-7%] w-[30vw] h-[25vh] lg:w-[15vw] lg:h-[37vh] rounded-[20px]   z-1  bg-[rgb(255,223,184)] [color-scheme:light] appearance-none"></div>{" "}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-end relative pt-[15%]">
          <div className="lg:w-[70%] w-full bg-[rgb(255,248,221)] [color-scheme:light] flex justify-between re landscape:lg:h-[66vh] portrait:lg:h-[55vh] landscape:xl:h-[66vh]">
            <div className="mt-[4%] lg:pl-[21%] lg:text-left text-center p-5 lg:p-0">
              <h2 className="text-[24px]  md:text-[40px] md:leading-12 xl:text-[3vw] 2xl:text-[2.7vw] leading-8 xl:leading-[4vw] 2xl:leading-[3vw]  font-medium  pt-[2%] lg:pt-0 text-[rgb(167,152,93)] [color-scheme:light]">
                Everyone Has a <br className="lg:hidden" /> Role to Play
              </h2>
              <p className="mt-[3%] 2xl:mt-[4%]  text-[1.7vh] md:text-[18px] lg:text-[1.6vw] 2xl:text-[1.4vw] text-[rgb(167,152,93)] [color-scheme:light] font-light lg:text-left text-center mb-[2%] 2xl:mb-[5%] md:max-w-[80%] md:mx-auto  lg:mx-0">
                We are creating a place where everyone belongs and can thrive.
                Just as no two innovators are the same, neither are we - and
                that's what drives our strength.
              </p>
              <div className="">
                <a
                  href="#"
                  className="flex justify-center lg:justify-start items-center gap-4 text-[rgb(167,152,93)] [color-scheme:light]"
                >
                  <span className="text-base md:text-lg lg:text-xl 2xl:text-2xl">
                    See our approach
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
          </div>
          <div className="w-[30%] absolute md:left-0 left-1/2 -translate-x-1/2 md:translate-x-0 lg:ml-[7%]">
            <div className="absolute md:left-[0%] ">
              <h1 className="text-[28px] md:text-[38px]  font-thin  ">
                How we act
              </h1>
              <div className="relative ">
                <div className="relative md:w-[446px] md:h-[400px] w-[80vw] h-[44vh] z-2 mt-10 rounded-[20px] border-[2.3px] border-[#CC5959]">
                  <Image
                    src="/logomnix.jpg"
                    alt="Hero Image"
                    fill
                    className="absolute object-cover rounded-[18px]"
                  ></Image>
                </div>
                <div className="absolute md:w-[17vw] w-[45vw] h-[25vh] lg:h-[40vh] md:h-[30vh] bottom-[-8%] left-[-8%]  rounded-[20px] bg-[rgb(248,237,193)] [color-scheme:light] appearance-none"></div>
                <div className="absolute w-[10vh] h-[10vh] md:w-[120px] md:h-[120px] bottom-[7%] right-[10%] md:right-[-15%] z-1 rounded-full bg-[rgb(248,237,193)] [color-scheme:light] appearance-none"></div>
                <div className="absolute top-[-5%] right-[8%] w-[30vw] h-[25vh] lg:w-[15vw] lg:h-[37vh] rounded-[20px]   z-1 bg-[rgb(248,237,193)] [color-scheme:light] appearance-none"></div>{" "}
              </div>
            </div>
          </div>
        </div> 
      </div>
    </div>
  );
};

export default About;
