import React from "react";
import Image from "next/image";
import Interaction from "./Interaction";
const Footer = () => {
  return (
    <div>
      <section>
        <footer className="bg-black text-white py-10 px-10 md:px-[96px] font-manrope md:pt-[80px] max-w-[2560px] mx-auto relative ">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-10">
              <div className="justify-center flex">
                <Image
                  src="/circle.gif"
                  alt="Hero Image"
                  width={180}
                  height={180}
                  className="object-cover"
                ></Image>
              </div>
               <Interaction>
              <h2 className="text-[24px] md:text-[52px] font-medium pb-[30px] pt-[35px]">
                Ready to Dive In?
              </h2>
              <p className="text-[13px] md:text-[28px] pb-[60px] font-light">
                Explore our hiring journey before you apply and find <br />{" "}
                answers to any questions you might have - all in one place.
              </p>
              </Interaction>
            </div>
            
              <Interaction>
            <div className="flex md:justify-center md:space-x-20 space-x-0 justify-between px-2 md:px-0">
              <a href="/hiring-at-minix" className="">
                {" "}
                
                <button className="text-[#181818] cursor-pointer bg-[#e8e6e6] border border-[#e8e6e6] rounded-[50px] px-[30px] py-[12px] md:text-[17px] text-[12px] font-medium transition-all duration-300 ease-in-out relative shadow-[0_0_0_#974a8f]">
                  Hiring at Minix
                </button>
              </a>
             <a href="/hiring-at-minix" className="">
                {" "}
                <button className="text-[#181818] cursor-pointer bg-[#e8e6e6] border border-[#e8e6e6] rounded-[50px] px-[30px] py-[12px] md:text-[17px] text-[12px] font-medium transition-all duration-300 ease-in-out relative shadow-[0_0_0_#974a8f]">
                  Read our FAQ
                </button>
              </a>
            </div>
              </Interaction>
          </div>
          <div className="mt-10 md:mt-[180px] md:mb-[20px]">
            <div className="md:flex  mt-6">
              <Interaction>
                <ul className="flex space-x-12 justify-between  pt-4 md:pt-0 text-[#A09F9F] text-[10px] md:text-[16px] font-light">
                    <li className="text-gray-400 hover:text-white"><a href="#">@2025 Minix</a></li>
                    <li className="text-gray-400 hover:text-white"><a href="#">Legal</a></li>
                    <li className="text-gray-400 hover:text-white"><a target="_blank" href="https://www.merillife.com/privacy-policy">Privacy center</a></li>
                </ul>
                </Interaction>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default Footer;
