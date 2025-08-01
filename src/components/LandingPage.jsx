import React from 'react'
import LocomotiveScroll from 'locomotive-scroll';

const LandingPage = () => {
    const locomotiveScroll = new LocomotiveScroll();
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className="w-full h-screen bg-zinc-900 pt-1">
        <div className="textstructure mt-52 px-20">
            {["We Create","Eye Opening","Presentation"].map((item,index) => {
                return   <div className="masker">
                <h1 className="uppercase text-[7.5vw] leading-[8vw] font-[Founders_Grotesk_X-Condensed] font-bold">
                {item}
                </h1>
            </div>
            }
        )}
        </div>
        <div className="border-t-[1px] border-zinc-700 mt-32 flex justify-between item-center py-5 px-20 font-[Founders_Grotesk_X-Condensed]">
            {["For public and private companies","From the first pitch to IPO"].map((item,index) =>
                <p className="text-md font-light tracking-tight leading-none">{item}</p>
               
        )}
        <div className="start">
            <div className="px-2 py-1 border-[1px] border-zinc-600 rounded-full text-xs uppercase">Start the project</div>
        </div>
        </div>
    </div>
  )
}

export default LandingPage