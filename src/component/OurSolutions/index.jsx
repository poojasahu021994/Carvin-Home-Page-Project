import React from 'react'
import cravinfood from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/_0003_cravinfood.png"
import cravinsports from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/_0004_cravinsports.png"
import cravincommerce from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/_0002_cravincommerce.png"

const cardsData = [
  {
    img: cravinfood,
    imgAlt: "Cravin Food",
    text: `Carvin food enables resturents to automate and take order online from anywhere on
     the internet seamlessly through whatsapp while being powerd by device agnostic dashboards that prioritise 
     ease of use and customer retention.`,
    buttonBg: "bg-red-600",
  },
  {
    img: cravinsports,
    imgAlt: "Cravin Sports",
    text: `Carvin food enables resturents to automate and take order online from anywhere on
     the internet seamlessly through whatsapp while being powerd by device agnostic dashboards that prioritise 
     ease of use and customer retention.`,
    buttonBg: "bg-[#b8f317]",
  },
  {
    img: cravincommerce,
    imgAlt: "Cravin Commerce",
    text: `Carvin food enables resturents to automate and take order online from anywhere on
     the internet seamlessly through whatsapp while being powerd by device agnostic dashboards that prioritise 
     ease of use and customer retention.`,
    buttonBg: "bg-orange-600",
  },
];
const OurSolutions = () => {
  return (
    <div className='w-full lg:px-40 md:px-20 px-10 mt-18'>
      <h1 className='lg:text-[2.9rem] md:text-[1.8rem] text-[1.5rem] font-extrabold mb-4' style={{ fontFamily: ' "Montserrat", sans-serif' }}>Our Solutions.</h1>
      <div className="flex md:flex-row flex-col justify-center items-center text-center gap-6 ">
        {cardsData.map((card, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center text-center lg:gap-6 md:gap-0 gap-3 bg-black rounded-[2.5rem] lg:p-10 md:p-7 p-10"
          >
            <div className="flex justify-center items-center mx-auto lg:h-[4.3rem] lg:w-[12rem] md:h-[3.5rem] md:w-[8rem] h-[3.5rem] w-[8rem]">
              <img src={card.img} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="text-white text-left lg:text-[1rem]md:text-[0.9rem] mx-auto max-w-[36rem] p-2 md:mb-3">
              <p className="text-justify font-medium leading-[1.2] lg:line-clamp-8 md:line-clamp-6">{card.text}</p>
            </div>
            <div className="flex justify-center items-center mx-auto">
              <button className={`${card.buttonBg} rounded-full lg:py-3 lg:px-6 md:py-2 md:px-4 py-2 px-4 text-white lg:text-sm md:text-xs font-medium cursor-pointer`}>
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default OurSolutions