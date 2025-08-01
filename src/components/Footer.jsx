import React from 'react'

export const Footer = () => {
  return (
    <div className="w-full h-screen flex gap-5 bg-zinc-600 p-20 ">
        <div className="w-1/2 font-[Founders_Grotesk_X-Condensed]">
        <h1 className='text-[10vh] uppercase semibold leading-none'>Eye-</h1>
        <h1 className='text-[10vh] uppercase semibold leading-none'>Opening</h1>
        </div>

        <div className="w-1/2 font-[Founders_Grotesk_X-Condensed]">
        <h1 className='text-[10vh] uppercase semibold'>Presentaions</h1>
         <div className="links mt-30 flex gap-10 font-semibold font-[Founders_Grotesk_X-Condensed]">
            Social Medias :
            {["Facebook", "Instagram", "Linkdin", "Insights","Contacts"].map((item, index) => (
            <a key={index} className="text-md font-semibold">{item}</a>
            ))}
        </div>
        </div>

    </div>
  )
}
