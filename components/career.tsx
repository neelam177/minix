"use client";
import React, { useState } from "react";
import Image from "next/image";
import HeroSection from "../components/HeroSection";

const Career = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="bg-[#ffe8c7] h-screen overflow-hidden">
      <HeroSection />
      <div className="max-w-7xl mx-auto  relative items-center ">
        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className=" text-center lg:text-left ">
            
            <h1 className="text-[35px] lg:text-[48px]  xl:text-[54px] 2xl:text-[60px] md:text-[48px]  font-normal whitespace-normal text-black lg:mt-20 mt-10 px-6 md:px-0 leading-10 md:leading-[80px]">
              Do you have <br className="hidden lg:block" /> What it takes to be
              a <br className="hidden lg:block" /> part of our team
            </h1>
            <div className="hidden md:block pt-20">
              <a href="/jobs" className="cursor-pointer">
                <button className="px-[30px] lg:px-[60px] py-[14px] lg:py-[15px] border rounded-full text-[14px] lg:text-[20px] hover:text-white hover:bg-black border-black font-medium  transform transition-all duration-1000 ease-out slide-up ">
                  Explore all jobs
                </button>
              </a>
            </div>
          </div>
          <div className="relative bottom-[-32vh] md:bottom-0">
            <div className=" relative rounded-full w-auto h-auto md:w-[500px] md:h-[500px] md:portrait:w-[600px] md:portrait:h-[600px] lg:w-[600px] lg:h-[600px] xl:w-[650px] xl:h-[650px] 2xl:w-[100vh] 2xl:h-[100vh]">
              <video
                src="/5.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className=" relative  mx-auto object-contain rounded-full "
              />

              <div className="">
                {/* <div className="absolute md:top-[10%] md:right-[55%] rounded-[10px] md:w-[198px] md:h-[294px] w-[122px] h-[181px] top-[10%] right-[60%] overflow-hidden"> */}
                <div className="overflow-hidden bg-white w-[122px] h-[181px] md:w-[198px] md:h-[294px] xl:w-[210px] xl:h-[300px] 2xl:w-[30%] 2xl:h-[40%] rounded-[10px] 2xl:rounded-[14px] absolute top-[6%] xl:top-[6%] 2xl:top-[3%] left-[18%] 2xl:left-[14%] md:portrait:left-[12%] md:portrait:top-[4%] z-[0] shadow">
                  <Image
                    src="/09.jpg"
                    alt="Hero Image"
                    fill
                    className=" object-cover"
                  ></Image>
                </div>
                {/* <div className="absolute top-[20%] right-[8%] rounded-[10px]  overflow-hidden md:w-[230px] md:h-[280px] w-[133px] h-[150px]"> */}
                  <div className="overflow-hidden heroBlock bg-white w-[133px] h-[150px] md:w-[215px] md:h-[243px] xl:w-[230px] xl:h-[280px] 2xl:w-[30%] 2xl:h-[35%] rounded-[10px] 2xl:rounded-[14px] absolute xl:top-[18%] xl:right-[9%] 2xl:top-[18%] 2xl:right-[17.5%] lg:right-[14%] lg:top-[16%] right-[29%] md:portrait:right-[15%] md:portrait:top-[17%] top-[18%]">

                
                  <Image
                    src="/server.jpg"
                    alt="Hero Image"
                    fill
                    className=" object-cover"
                  ></Image>
                </div>
                {/* <div className="absolute  top-[40%] left-[30%] rounded-[10px]  overflow-hidden md:w-[226px] md:h-[276px] w-[179px] h-[131px]"> */}
                <div className="overflow-hidden  bg-white w-[139px] h-[171px] md:w-[226px] md:h-[276px] xl:w-[230px] xl:h-[300px] 2xl:w-[31%] 2xl:h-[40%] rounded-[10px] 2xl:rounded-[14px] absolute top-[36%] xl:top-[46%] 2xl:top-[38%] left-[25%] sm:left-[24%] z-[10] shadow">
                  <Image
                    src="/laptop.jpg"
                    alt="Hero Image"
                    fill
                    className=" object-cover"
                  ></Image>
                </div>
                {/* <div className="absolute top-[60%] left-[20%] rounded-[10px]  overflow-hidden md:h-[110px] md:w-[121px] w-[80px] h-[100px]"> */}
                <div className="overflow-hidden  bg-white w-[80px] h-[100px] md:w-[121px] md:h-[110px] lg:w-[120px] lg:h-[120px] xl:w-[139px] xl:h-[129px] 2xl:w-[20%] 2xl:h-[20%] rounded-[10px] 2xl:rounded-[14px] absolute top-[45%] xl:top-[56%] 2xl:top-[48%] left-[15%] 2xl:left-[9%] shadow z-[20] md:portrait:left-[8%] md:portrait:top-[57%]">

              
                  <Image
                    src="/office.jpg"
                    alt="Hero Image"
                    fill
                    className=" object-cover"
                  ></Image>
                </div>
                {/* <div className="absolute top-[70%] right-[8%] rounded-[10px]  overflow-hidden md:w-[188px] md:h-[155px] w-[150px] h-[95px]"> */}
                  <div className="overflow-hidden  bg-white w-[150px] h-[95px] z-[20] md:w-[243px] md:h-[155px] lg:w-[180px] lg:h-[155px] xl:w-[210px] xl:h-[130px] 2xl:w-[32%] 2xl:h-[22%] rounded-[10px] 2xl:rounded-[14px] absolute lg:top-[61%] top-[50%] xl:top-[65%] 2xl:top-[60%] right-[16%] lg:right-[4%] xl:right-[0%] 2xl:right-[6.5%] md:portrait:right-[-6%] md:portrait:top-[61%]">

                
                  <Image
                    src="/ipad.jpg"
                    alt="Hero Image"
                    fill
                    className=" object-cover"
                  ></Image>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center relative z-20">
          <div
            className={`absolute flex bottom-35 justify-between rounded-full bg-white/30 border-white/20 backdrop-blur-[15px] left-1/2 transform -translate-x-1/2 py-4 px-6 border transition-all duration-500
            ${isFocused ? "md:w-[900px] w-full" : "md:w-[550px] w-auto"}`}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          >
            <div className="flex  space-x-4 items-center">
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="10.2617"
                  cy="10.2589"
                  rx="9.26171"
                  ry="9.25895"
                  stroke="black"
                  strokeWidth="1.5"
                ></ellipse>
                <line
                  x1="0.75"
                  y1="-0.75"
                  x2="6.05996"
                  y2="-0.75"
                  transform="matrix(-0.707212 -0.707001 0.707212 -0.707001 22.4844 21)"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></line>
              </svg>
              <input
                placeholder="Search Jobs and keywords"
                className="md:text-[18px] text-[12px]  font-extralight relative  text-black focus:outline-none focus:ring-0 invalid:border-white/20  border-white/20 "
                type="text"
              />
            </div>
            <button
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              aria-label="Search"
            >
              <div className="  w-10 h-10">
                <svg
                  className=""
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="18" cy="18" r="18" fill="black"></circle>
                  <line
                    x1="12.5"
                    y1="17.5"
                    x2="24.5"
                    y2="17.5"
                    stroke="white"
                    stroke-linecap="round"
                  ></line>
                  <path
                    d="M20 13L24.5 17.5L20 22"
                    stroke="white"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
