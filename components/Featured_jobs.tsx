import React from "react";
import Image from "next/image";
import Interaction from "./Interaction";
const Featured_jobs = () => {
  return (
    <div>
      <section className="">
        <div className="bg-[#FFF5FF] px-5 md:px-0">
          <div className=" md:px-[60px] xl:pl-[160px] xl:pr-[60px] pt-[60px] md:py-[138px]">
             <Interaction>
            <h3 className="text-[22px] md:text-[44px] font-medium text-center pb-[50px] md:pb-[90px]">
              Featured jobs
            </h3>
             </Interaction>
          </div>
          <div className="max-w-[1250px] 3xl:max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-[50px] md:gap-[75px] pb-[60px]">
            <div className="relative w-[310px] h-[310px] md:w-[500px] md:h-[500px]  rounded-[20px] gap-[50px] md:gap-[75px] overflow-hidden mx-auto">
              <Image
                src="/featured1.jpg"
                alt="Hero Image"
                fill
                className=" object-cover"
              ></Image>
            </div>
            <div><Interaction>
              <div className="flex space-x-[30px] justify-center md:justify-start">
                 
                <button className="md:px-[38px] px-[26px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer bg-black text-white">
                  Engineering
                </button>
                <button className="px-[26px] md:px-[38px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer text-[#9E9E9E] border">
                  Security
                </button>
                 
              </div>
              </Interaction>
              <div className="text-center md:text-left pt-[35px] justify-between">
                 <Interaction>
                <h2 className="text-[28px] md:text-[42px] font-medium items-center  leading-[38px] md:leading-[58px]">
                  Low Latency C++ <br className="hidden md:block" /> Developer
                </h2>
                <h3 className="font-manrope text-[28px] md:text-[42px] text-[#9E9E9E] font-medium pt-1 md:pt-0 leading-[38px] md:leading-[58px]">
                  Every nanosecond counts
                </h3>
                <p className="text-[14px] md:text-[22px] justify-center font-light leading-normal pt-5 md:pt-[30px] md:text-justify">
                  As a Low Latency C++ Developer, you’ll engineer the systems
                  that sit closest to the market—where every nanosecond matters
                  and precision is a competitive advantage.
                </p>
                 </Interaction>
              </div>
              <div className="mt-15 lg:mt-12">
                <a href="/jobs/Low Latency C++ Developer" className="">
                 <Interaction>
                  <span className="flex gap-4 items-center text-[20px] justify-center">
                    Apply now
                    <span>
                      <svg
                        viewBox="0 0 14 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                      >
                        <path
                          d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      {/* <svg
                        viewBox="0 0 14 15"
                        fill="none"
                        width="13"
                        xmlns="http://www.w3.org/2000/svg"
                        className="button__icon-svg button__icon-svg--copy"
                      >
                        <path
                          d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                          fill="currentColor"
                        ></path>
                      </svg> */}
                    </span>
                  </span>
                   </Interaction>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="">
        <div className="bg-[#FFF1F1]">
          <div className="px-5  md:px-[60px] xl:pl-[160px] xl:pr-[60px] pt-20 md:py-[138px]">
            <div className="max-w-[1250px] 3xl:max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-[50px] md:gap-[75px] pb-[60px]">
              <div className="order-2 md:order-1">
                 <Interaction>
                <div className="flex space-x-[30px] justify-center md:justify-end">
                  
                  <button className="px-[26px] md:px-[38px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer text-[#9E9E9E] border">
                    Researcher
                  </button>
                  <button className="md:px-[38px] px-[26px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer bg-black text-white">
                    Research & Trading
                  </button>
                </div>
                   </Interaction>
                <div className="text-center landscape:md:text-right pt-[35px]">
                   <Interaction>
                  <h2 className="text-[28px] md:text-[42px] font-medium items-center font-manrope leading-[38px] md:leading-[58px]">
                    Quantitative Researcher
                  </h2>
                  <h3 className="font-manrope text-[28px] md:text-[42px] text-[#9E9E9E] font-medium pt-1 md:pt-0 leading-[38px] md:leading-[58px]">
                    Discover Pattens
                  </h3>
                  <p className="text-[14px] md:text-[22px] font-light leading-normal pt-5 md:pt-[30px]">
                    We are looking for a skilled You’ll turn raw data into
                    predictive models that drive alpha through statistical
                    precision and machine learning.
                  </p>
                   </Interaction>
                </div>
                <div className="mt-15 lg:mt-12">
                  <a href="/jobs/Low Latency C++ Developer" className="">
                   <Interaction>
                    <span className="flex gap-4 items-center text-[20px] md:justify-end justify-center">
                      Apply now
                      <span>
                        <svg
                          viewBox="0 0 14 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                        >
                          <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                    </span>
                     </Interaction>
                  </a>
                </div>
              </div>
              <div className="relative w-[310px] h-[310px] md:w-[500px] md:h-[500px]  rounded-[20px] gap-[50px] md:gap-[75px] overflow-hidden mx-auto order-1 md:order-2">
                <Image
                  src="/09(1).jpg"
                  alt="Hero Image"
                  fill
                  className=" object-cover"
                ></Image>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="">
        <div className="bg-[#F6F8FF]">
          <div className="px-5  md:px-[60px] xl:pl-[160px] xl:pr-[60px] pt-20 md:py-[138px] ">
            <div className="max-w-[1250px] 3xl:max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-[50px] md:gap-[75px] pb-[60px]">
              <div className="relative w-[310px] h-[310px] md:w-[500px] md:h-[500px]  rounded-[20px] gap-[50px] md:gap-[75px] overflow-hidden mx-auto">
                <Image
                  src="/server.jpg"
                  alt="Hero Image"
                  fill
                  className=" object-cover"
                ></Image>
              </div>
              <div>
                   <Interaction>
                <div className="flex space-x-[30px] justify-center md:justify-start">
                  <button className="md:px-[38px] px-[26px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer bg-black text-white">
                    Network & Infrastructure
                  </button>
                  <button className="px-[26px] md:px-[38px] py-2 rounded-full text-xs md:text-[16px] cursor-pointer text-[#9E9E9E] border">
                    Network
                  </button>
                </div>
                   </Interaction>
                <div className="text-center md:text-left pt-[35px]">
                   <Interaction>
                  <h2 className="text-[28px] md:text-[42px] font-medium items-center font-manrope leading-[38px] md:leading-[58px]">
                    Network Engineer
                  </h2>
                  <h3 className="font-manrope text-[28px] md:text-[42px] text-[#9E9E9E] font-medium pt-1 md:pt-0 leading-[38px] md:leading-[58px]">
                   Architecting Speed
                  </h3>
                  <p className="text-[14px] md:text-[22px] font-light leading-normal pt-5 md:pt-[30px] md:text-justify justify-center">
                   We are looking for a skilled and detail-oriented Network Engineer to design, implement, and optimize networks that power our trading infrastructure.
                  </p>
                   </Interaction>
                </div>
                <div className="mt-15 lg:mt-12">
                  <a href="/jobs/Low Latency C++ Developer" className="">
                   <Interaction>
                    <span className="flex gap-4 items-center text-[20px] md:text-left justify-center">
                      Apply now
                      <span>
                        <svg
                          viewBox="0 0 14 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                        >
                          <path
                            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                    </span>
                     </Interaction>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Featured_jobs;
