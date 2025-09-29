import React from 'react'
import Pbh from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Customer logos/_0004_pbh.png"
const statsData = [
  {
    id: 1,
    value: "2600+",
    description: "New Leads generated",
  },
  {
    id: 2,
    value: "1000+",
    description: "Active Paying customers",
  },
  {
    id: 3,
    value: (
      <>
        <span className="text-2xl font-bold">AED</span> 300K
      </>
    ),
    description: "In booking transactions",
  },
  {
    id: 4,
    value: "85%",
    description: "Customer booking retention",
  },
];
const HelpSection = () => {
  return (
    <div className="w-full px-10 md:px-20 lg:px-40 mt-10 md:mt-20">
  {/* Heading + Paragraph */}
  <div>
    <h1
      className="lg:text-2xl md:text-[2.4rem] text-[1.5rem] sm:text-3xl md:text-4xl lg:text-[3rem] font-black leading-snug sm:leading-snug md:leading-[1.2] w-full lg:w-[50%]"
      style={{ fontFamily: '"Montserrat", sans-serif' }}
    >
      We helped{" "}
      <span className="inline-flex items-center">
        <img
          src={Pbh}
          alt="PBH"
          className="w-[80px] sm:w-[100px] md:w-[100px] h-[50px] sm:h-[65px] md:h-[76px] object-contain align-middle"
        />
      </span>
      <br />
      save{" "}
      <span
        className="text-[#a6d304] text-3xl sm:text-3xl md:text-[2.6rem] font-black"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        AED 25000
      </span>{" "}
      <br />
      in{" "}
      <span
        className="text-[#a6d304] font-black text-2xl sm:text-3xl md:text-[2.9rem]"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        6
      </span>{" "}
      months.
    </h1>

    <p className="text-gray-800 font-medium text-base sm:text-lg md:text-xl w-full lg:w-[55%] text-justify leading-relaxed sm:leading-snug md:leading-[1.5] mt-4">
      Yonex Pioneers Badminton Hub has been actively using Cravin Sports for all
      their online and in-person bookings and data collection. They have saved
      immensely with Cravin while also retaining their customer data for
      retargetting.
    </p>
  </div>

  {/* Stats */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4  gap-6 sm:gap-8 md:gap-10 mt-10">
    {statsData.map((item) => (
      <div
        key={item.id}
        className="bg-gray-100 lg:py-6 lg:px-4 md:py-6 md:px-6 rounded-[1.5rem] sm:rounded-[2rem] text-center"
      >
        <h2
          className="text-[#a6d304] lg:text-[2.5rem] sm:text-4xl md:text-[2.3rem] font-extrabold mb-1"
          style={{ fontFamily: "'Patrick Hand', cursive" }}
        >
          {item.value}
        </h2>
        <p className="text-gray-800 font-medium lg:text-[1.3rem] sm:text-lg md:text-[1.6rem]">
          {item.description}
        </p>
      </div>
    ))}
  </div>
</div>

  )
}

export default HelpSection