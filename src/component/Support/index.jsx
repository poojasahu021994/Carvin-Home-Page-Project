import React from 'react'
import ZamZam from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0007_zamzam.png"
import insportz from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0000_insportz.png"
import dhabaLane from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0001_dhaba-lane.png"
import calicut from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0005_calicut-notebook.png"
import Pbh from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0004_pbh.png"

const Support = () => {
  return (
    <div className='w-full'>
        <div className="lg:mt-22 md:mt-22 mt-10 flex justify-start items-center text-center gap-6 bg-gray-200 lg:py-6 md:py-4 w-full px-10 py-4 md:px-20 lg:px-40 z-10 relative overflow-visible">
        <div className="lg:text-2xl md:text-[1rem] text-[0.7rem] font-bold lg:h-[3rem] lg:w-[15rem] md:h-[5rem] md:w-[15rem] h-[4rem] w-[15rem] text-left">Built to support SMEs everywhere.</div>
        <div className="lg:h-[6rem] lg:w-[5rem] md:h-[3.5rem] md:w-[4rem]"><img src={ZamZam} alt="" className="w-full h-full object-cover"/></div>
        <div className="lg:h-[6rem] lg:w-[12rem] md:h-[4rem] md:w-[8rem]"><img src={insportz} alt="" className="w-full h-full object-cover" /></div>
        <div className="lg:h-[7rem] lg:w-[12rem] md:h-[4rem] md:w-[8rem]"><img src={dhabaLane} alt="" className="w-full h-full object-cover" /></div>
        <div className="lg:h-[5rem] lg:w-[10rem] md:h-[4rem] md:w-[8rem]"><img src={calicut} alt="" className="w-full h-full object-cover"/></div>
        <div className="lg:h-[7rem] lg:w-[9rem] md:h-[4rem] md:w-[8rem]"><img src={Pbh} alt="" className="w-full h-full object-cover"/></div>
    </div>
    </div>
  )
}

export default Support