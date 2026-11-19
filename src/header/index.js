import React from "react";
import Logo from "../assert/photo/logo.svg";
export default function Header() {
  return (
    <div>
       <div className="tablet:hidden mobile:hidden">
        <div className="pt-[25px] pb-[50px] px-[170px] w-[100%] absolute w-[100%] top-[50px] flex items-center justify-between">
          <div>
            <img src={Logo} alt="" />
          </div>
          <div className="flex items-center text-white gap-[60px] tracking-wider">
            <div className="border-b-2 border-[#e334f8]"><b>Home</b> </div>
            <div><b>AI Detector</b> </div>
            <div><b>Plagiarism Checker</b> </div>
            <div><b>Affiliate</b> </div>
            <div><b>Pricing</b> </div>
            <div><b>Blog</b> </div>
            <div>
                <button className="bg-gradient-to-r from-[#cd28f2] to-[#f941fe] w-[100px] h-[39px] rounded-[30px]" type="button">Sign in</button>
            </div>
            </div>
        </div>
      </div> 
         <div className="tablet:block hidden">
        <div className="pt-[25px] pb-[50px] px-[20px] w-[100%] absolute w-[100%] top-[50px] flex items-center justify-between">
          <div>
            <img src={Logo} alt=""/>
          </div>
          <div>
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="#fff" d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"></path></svg>
          </div>
        </div>
      </div>   
    </div> 
  )
} 