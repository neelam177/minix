"use client";
import React, { useState } from "react";
import Image from "next/image";
import Interaction from "./Interaction";

const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#ffefde] w-full">
      <div className="max-w-7xl mx-auto  relative  ">
        <div className="flex justify-between items-center py-5 px-4 lg:px-0 ">
          <div className="relative w-[90px] h-[24px] ">
            <Image
              src="/images1.png"
              alt="Hero Image"
              width={90}
              height={24}
              className="object-contain h-auto"
            ></Image>
          </div>
          <div className="hidden lg:block">
            <Interaction>
            <ul className="flex lg:space-x-[50px] xl:space-x-[60px] 2xl:space-x-[105px] text-[16px] font-normal text-black  cursor-pointer ">
              <li className="font-semibold">
                <a href="#">Career</a>
              </li>
              <li>
                <a href="/minix-mode">Minix Mode</a>
              </li>
              <li>
                <a href="#">Menifesto</a>
              </li>
              <li>
                <a href="#">Belonging</a>{" "}
              </li>
              <li>
                <a href="#">Impact</a>
              </li>
              <li>
                <a href="#">Hiring</a>
              </li>
            </ul>
            </Interaction>
          </div>
          <div className=" hidden lg:block">
            <Interaction>
            <p>All Jobs</p>
            </Interaction>
          </div>
          <div className="lg:hidden block">
            <div style={{ opacity: 1, transform: "none" }}>
              <button
                className="flex"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 6L18 18M6 18L18 6"
                      stroke="black"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    className=""
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.28307 19L20 19M19.9996 12L4 12M20 5L12.9719 5"
                      stroke="black"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    ></path>
                  </svg>
                )}
              </button>
            </div>
            {isMenuOpen && (
              <div className="top-16 absolute left-0 w-full  bg-white ">
                <div className="px-5 py-8">
                  <Interaction>
                  <ul className="flex flex-col space-y-5 text-[22px] font-normal text-black">
                    <li className="font-semibold">
                      <a href="#">Home</a>
                    </li>
                    <li className="font-semibold">
                      <a href="#">About</a>
                    </li>

                    <ul className="space-y-4  font-normal text-black  ">
                      <div>
                        <a href="" className="font-semibold">
                          Career
                        </a>
                      </div>
                      <div className="pl-4 space-y-4">
                        <li>
                          <a href="#">Menifesto</a>
                        </li>
                        <li>
                          <a href="#">Minix Mode</a>
                        </li>
                        <li>
                          <a href="#">Belonging</a>
                        </li>
                        <li>
                          <a href="#">Impact</a>
                        </li>
                        <li>
                          <a href="#">Hiring</a>
                        </li>
                        <li>
                          <a href="#">All Jobs</a>
                        </li>
                      </div>
                    </ul>
                  </ul>
                  </Interaction>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
