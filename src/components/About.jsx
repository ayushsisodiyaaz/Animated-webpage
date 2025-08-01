import React from 'react'

const About = () => {
  return (
   <div className="w-full py-40 bg-[#CDEA68] rounded-tl-3xl text-black">
    <h1 className='text-[3vw] font-[Founders_Grotesk_X-Condensed] leading-[3.5vw] tracking-tight'>Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell prod­ucts, ex­plain com­plex ideas, and hire great peo­ple.</h1>
   <div className="w-full flex gap-5 border-t-[1px] pt-10 mt-20 border-zinc-900 ">
    <div className=" ml-5 w-1/2 ">
    <h1 className='text-7xl font-[Founders_Grotesk_X-Condensed]'>Our Approch</h1>
    <button className='px-5 py-3 mt-10 text-white bg-zinc-900 rounded-full text-xs uppercase'>Read More</button>
    </div>
    <div className="w-1/2 h-[70vh] rounded-3xl bg-[#CDCA68]"></div>
    
   </div>
   </div>
  )
}

export default About