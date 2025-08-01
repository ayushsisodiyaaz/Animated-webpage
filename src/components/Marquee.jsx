import React from 'react'
import {motion} from "framer-motion"
const Marquee = () => {
    
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full py-20 rounded-xl bg-[#004D43]">
        <div className="text border-t-[0.5px] border-b-[0.5px] border-zinc-300 flex  overflow-hidden whitespace-nowrap">
            <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat: Infinity, duration:10}} className="text-[15vw] leading-none font-[Founders_Grotesk_X-Condensed] uppercase pt-10 -mb-[3vw] font-semibold pr-20" > we are ochi</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat: Infinity, duration:10}} className="text-[15vw] leading-none font-[Founders_Grotesk_X-Condensed] uppercase pt-10 -mb-[3vw] font-semibold pr-20" > we are ochi</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat: Infinity, duration:10}} className="text-[15vw] leading-none font-[Founders_Grotesk_X-Condensed] uppercase pt-10 -mb-[3vw] font-semibold pr-20" > we are ochi</motion.h1>
        </div>
    </div>
  )
}

export default Marquee