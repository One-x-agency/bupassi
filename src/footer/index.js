import React from "react";
import Logo13 from "../assert/photo/logo13.svg";
import Logo14 from "../assert/photo/logo14.png";
import Logo15 from "../assert/photo/logo15.svg";
import Logo16 from "../assert/photo/logo16.svg";
import Logo17 from "../assert/photo/logo17.svg";
import Logo18 from "../assert/photo/logo18.svg";
export default function Footer() {
  return (
    <>
       <div class="bg-[#070b15]">
        <div className="px-[153px] tablet:px-[20px]">
          <div className="flex justify-between border-t border-solid border-[#64748b] py-[40px] border-b tablet:flex-col tablet:gap-[30px] ">
            <div>
              <img src={Logo13} alt="" />
              <img className="pt-[14px]" src={Logo14} alt="" />
            </div>
            <div className="flex gap-[30px] items-center tablet:flex-col tablet:items-start tablet:gap-[20px]">
              <div className="text-white text-[16px] font-bold">Home</div>
              <div className="text-white text-[16px] font-bold">Pricing</div>
              <div className="text-white text-[16px] font-bold">Blog</div>
              <div className="text-white text-[16px] font-bold">Contact Us</div>
              <div className="text-white text-[16px] font-bold">About Us</div>
              <div className="text-white text-[16px] font-bold">Disclaimer</div>
              <div className="text-white text-[16px] font-bold">
                Write For Us
              </div>
              <div className="text-white text-[16px] font-bold">
                Our Affiliate Program
              </div>
              <div className="text-white text-[16px] font-bold">Sitemap</div>
            </div>
          </div>
        </div>
        <div className="bg-[#0f172a] rounded-[8px] flex justify-center p-[8px] mt-[24px] mobile:px-[20px]">
          <div className="text-white text-[14px] tracking-[1px] leading-[18px] mobile:text-[11px]">
            🎀 Exciting Update : Get 50% off on the Lifetime Plan ! Hurry, offer
            ends soon. 👉 Use code REMOVEAI
          </div>
        </div>
        <div className="px-[153px] py-[25px] tablet:px-[20px]">
          <div className="flex gap-[20px] items-center ">
            <div className="text-white mobile:text-[14px]">Privacy Policy</div>
            <div className="flex gap-[137px] items-center tablet:gap-[0px] ">
              <div className="text-white mobile:text-[14px]">Terms & Conditions</div>
              <div className="text-white mobile:text-[14px]">
                Copyright Bypass AI © 2025. All Rights Reserved
              </div>
              <div className="flex gap-[20px] items-center ">
                <div className="text-white mobile:text-[14px]">follow Us :</div>
                <div>
                  <img className="mobile:min-w-[20px]" src={Logo15} alt="" />
                </div>
                <div>
                  <img className="mobile:min-w-[20px]" src={Logo16} alt="" />
                </div>
                <div>
                  <img className="mobile:min-w-[20px]" src={Logo17} alt="" />
                </div>
                <div>
                  <img className="mobile:min-w-[20px]" src={Logo18} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden mobile:block">
            <div className="flex items-center flex-col">
              <div className="flex">
                <div>
                <div className="text-white mobile:text-[14px]">Privacy Policy</div> 
                </div>
                <div>
                <div className="text-white mobile:text-[14px]">Terms & Conditions</div> 
                </div>
                <div className="text-white mobile:text-[14px]">
                Copyright Bypass AI © 2025. All Rights Reserved
              </div>
              </div>  
            </div>
        </div>
      </div> 
    </>
  );
}
