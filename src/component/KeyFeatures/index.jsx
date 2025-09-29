import React from 'react'

import marketinganalytics from "../../assets/Landing Page Assets/marketing analytics.png"
import CustomChatbot from "../../assets/Landing Page Assets/CustomChatbot.png"
import Dashboard from "../../assets/Landing Page Assets/Dashboard.png"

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
const KeyFeatures = () => {
  return (
    <div className='w-full lg:px-40 md:px-20 px-10 mt-20'>

      <div className='flex justify-center text-center mx-auto max-w-[40rem] mb-10'>
        <h1 className='lg:text-[2.9rem] md:text-[1.7rem] text-[1.5rem] font-extrabold leading-[1.1]' style={{ fontFamily: ' "Montserrat", sans-serif' }}>Key features that make <br /> us incredible.</h1>
      </div>

      <div className=''>
        {/* 1st section */}
        <div className='bg-[#f1f1f1] rounded-4xl py-8 px-10 mb-5' >

          <div className='lg:text-[2.2rem] md:text-[1.7rem] text-[1rem] font-extrabold leading-[1.1]' style={{ fontFamily: ' "Montserrat", sans-serif' }}>Commission free.<br />Money straight to you.<br />
            <span>Always.</span>
          </div>
          <div className='text-[1.2rem] max-w-[39rem] font-semibold text-gray-600 leading-[1.1] mt-3'>
            <p>Carvin has the umique ability to be integrated whith any payment gateway that our merchants
              desire, which means that your money comes straight to you.</p>
          </div>
        </div>
        {/* 2nd section */}
        <div className='flex lg:flex-row md:flex-col flex-col justify-between items-center gap-5 mb-5'>
          {/* right section */}
          <div className='bg-[#f1f1f1] rounded-4xl flex justify-between items-center gap-8 h-[18rem]  relative'>

            <div className="absolute top-0  h-[18rem]">
              <img src={marketinganalytics} alt="" className="rounded-4xl h-full" />
            </div>
            <div className='ml-[10rem] pt-5 pl-12 pb-5 pr-8'>
              <div className='lg:text-[2rem] md:text-[2rem] text-[1.rem] font-extrabold leading-tight'>Data in the palm<br />of yuor hand.<br />
              </div>
              <div className="mt-4 lg:text-[1.1rem] md:text-[1.1rem] text-[0.8rem] leading-[1.1] font-semibold text-gray-600">
                <p>Carvin enables you to securely collect customer data as well as
                  analytics in order to retarget customers with promotions and improve sales.</p>
              </div>
            </div>

          </div>
          {/* left section */}
          <div className='bg-black text-white rounded-4xl flex justify-between items-center gap-2 h-[18rem] relative'>
            <div className='pt-8 pl-8 pb-8 mr-[11rem]'>
              <div className='lg:text-[2rem] md:text-[2rem] text-[1.1rem] font-bold leading-tight'> AI chatbot and <br /> inbox functions.
              </div>
              <div className="mt-4 lg:text-[1.1rem] md:text-[1.1rem] text-[0.8rem] leading-[1.1]">
                <p>carvin offers interactive AI based chatbot funcationalities along with a unfiled Indox to
                  streamline conversations and keep your business running 24/7.</p></div>
            </div>
            <div className='absolute top-4 right-0 rounded-4xl h-[17rem]'>
              <img src={CustomChatbot} alt="" className='h-full' />
            </div>

          </div>
        </div>
        {/* 3rd section */}
        <div className='bg-[#f1f1f1] rounded-4xl flex justify-between items-center lg:h-[21rem] md:h-[20rem] relative'>
          <div className='lg:p-10 md:p-8 p-5'>
            <div className='lg:text-[2.1rem] md:text-[1.8rem] text-[1rem] font-extrabold leading-[1.2]'>Detailed industry<br /> specific dashboards for <br /> maximum freedom.
            </div>
            <div className="mt-4 lg:text-[1.1rem] md:text-[0.9rem] text-[0.6rem] leading-[1.2] font-semibold lg:w-[40rem] md:w-[20rem] text-gray-600">
              <p> Our industry specific dashboards are tailored to the needs of our merchants with an emphasis
                on ease of use while also enabling a full fledged solution that offers end to end customer
                support to help retain your customers.</p></div>
          </div>
          <div className="absolute right-0  lg:h-[28rem] md:h-[26rem]">
            <img src={Dashboard} alt="" className='h-full rounded-4xl' />
          </div>

        </div>
      </div>
      {/* We help section */}

    </div>
  )
}

export default KeyFeatures;