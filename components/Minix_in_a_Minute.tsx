import React from "react";
import Image from "next/image";
import Interaction from "./Interaction";
const Minix_in_a_Minute = () => {
  return (
    <div className="max-w-[2560px] mx-auto overflow-hidden ">
      <div className="bg-white rounded-t-[40px] px-5 md:px-5 xl:px-[60px] lg:px-15 pb-20 md:pb-[85px] lg:pb-[115px] pt-[60px] md:pt-[75px] lg:pt-[100px]">
        <Interaction>
          <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-medium text-center mb-10 lg:mb-12">
            Minix in a Minute
          </h2>
        </Interaction>
        <div className="max-w-[1250px] 3xl:max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-5 lg:items-center lg:portrait:grid-cols-1 items-center space-y-[50px] sm:space-y-[60px] landscape:gap-x-[70px] min-[1025px]:gap-x-[70px]">
          <div className="lg:col-span-2 px-5 md:px-0">
            <div className=" relative md:w-[452px] md:h-[496px] w-[310px] h-[310px]">
              <Image
                src="/quickLinks.jpg"
                alt="Hero Image"
                fill
                className=" object-cover rounded-[20px]"
              ></Image>
            </div>
          </div>
          <div className="lg:col-span-3 md:space-y-[25px] space-y-10 flex flex-col ">
            <a
              href="#"
              className="w-full items-center flex justify-between border border-[#B9B9B9] rounded-full hover:border-black pr-[10px] sm:pr-[13px] pl-[15px] sm:pl-[40px] md:pl-[45px] py-[10px] sm:py-[13px] text-[14px] sm:text-[20px] md:text-[24px] font-light cursor-pointer"
            >
              <Interaction>
                <p className="text-[#787878]">
                  Explore our work domains and{" "}
                  <span className="font-medium pl-2 text-black">
                    categories
                  </span>
                </p>
              </Interaction>
              <div className="size-[40px] md:size-[60px] lg:size-[70px] flex items-center justify-center">
                <div className="md:text-[24px] text-[20px] cursor-pointer font-light">
                  <button className="md:w-[76px] md:h-[76px] w-[54px] h-[54px]  cursor-pointer bg-transparent text-bl border-1 outline-none  relative overflow-hidden rounded-full flex items-center justify-center  text-black transition">
                    <div className="absolute top-0 -left-[69px] flex">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 md:size-6 arrow-icon "
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        ></path>
                      </svg>

                      {/* <span className="button-elem">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-5 md:size-6 arrow-icon"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          ></path>
                        </svg>
                      </span> */}
                    </div>
                  </button>
                </div>
              </div>
            </a>
            <a
              href="#"
              className="w-full items-center flex justify-between border border-[#B9B9B9] rounded-full hover:border-black pr-[10px] sm:pr-[13px] pl-[15px] sm:pl-[40px] md:pl-[45px] py-[10px] sm:py-[13px] text-[14px] sm:text-[20px] md:text-[24px] font-light cursor-pointer"
            >
              <Interaction>
                <p className="font-medium text-black">
                  Students,
                  <span className="font-light text-[#787878]">
                    {" "}
                    who ship code, Not just mugs
                  </span>
                </p>
              </Interaction>
              <div className="size-[40px] md:size-[60px] lg:size-[70px] flex items-center justify-center">
                <div className="md:text-[24px] text-[20px] cursor-pointer font-light">
                  <button className="md:w-[76px] md:h-[76px] w-[54px] h-[54px] cursor-pointer bg-transparent text-bl border-1 outline-none  relative overflow-hidden rounded-full flex items-center justify-center  text-black transition">
                    <div className="absolute top-0 -left-[69px] flex">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 md:size-6 arrow-icon "
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        ></path>
                      </svg>

                      {/* <span className="button-elem">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-5 md:size-6 arrow-icon"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          ></path>
                        </svg>
                      </span> */}
                    </div>
                  </button>
                </div>
              </div>
            </a>
            <a
              href="#"
              className="w-full items-center  flex justify-between border border-[#B9B9B9] rounded-full hover:border-black pr-[10px] sm:pr-[13px] pl-[15px] sm:pl-[40px] md:pl-[45px] py-[10px] sm:py-[13px] text-[14px] sm:text-[20px] md:text-[24px] font-light cursor-pointer"
            >
              {" "}
              <Interaction>
                <p className="text-[#787878]">
                  Know more about
                  <span className="font-medium pl-2 text-black">
                    Life at Minix
                  </span>
                </p>
              </Interaction>
              <div className="size-[40px] md:size-[60px] lg:size-[70px] flex items-center justify-center">
                <div className="md:text-[24px] text-[20px] cursor-pointer font-light">
                  <button className="md:w-[76px] md:h-[76px] w-[54px] h-[54px]  cursor-pointer bg-transparent text-bl border-1 outline-none  relative overflow-hidden rounded-full flex items-center justify-center  text-black transition">
                    <div className="absolute top-0 -left-[69px] flex">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 md:size-6 arrow-icon "
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        ></path>
                      </svg>

                      {/* <span className="button-elem">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-5 md:size-6 arrow-icon"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          ></path>
                        </svg>
                      </span> */}
                    </div>
                  </button>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Minix_in_a_Minute;

