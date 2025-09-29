import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from 'swiper/modules';
import { SiMeta } from "react-icons/si";
import { BiLogoStripe } from "react-icons/bi";
import { IoLogoEuro } from "react-icons/io";
import { BiLogoCodepen } from "react-icons/bi";
import { PiContactlessPaymentBold } from "react-icons/pi"
import { SiWhatsapp } from "react-icons/si";

const brands = [
  { name: "Meta", desc: "Run ads directly from Meta platforms to your Cravin store.", bgColor: "bg-blue-100", color: "bg-blue-500", icon: <SiMeta /> },
  { name: "Network", desc: "Seamless transactions for merchants with ENBD Accounts.", bgColor: "bg-red-100", color: "bg-red-400", icon: <IoLogoEuro /> },
  { name: "TAP Payments", desc: "Offer your customers unique checkout options", bgColor: "bg-gray-100", color: "bg-gray-300", icon: <PiContactlessPaymentBold /> },
  { name: "Zoho", desc: "The industry leader for accounting and bookkeeping.", bgColor: "bg-blue-100", color: "bg-blue-200", icon: <BiLogoCodepen /> },
  { name: "Whatsapp", desc: "Hook customers from their favorite messaging platform.", bgColor: "bg-green-100", color: "bg-green-400", icon: <SiWhatsapp /> },
  { name: "Stripe", desc: "The global leader in payments for seamless settlements.", bgColor: "bg-purple-100", color: "bg-purple-400", icon: <BiLogoStripe /> },

];

const BrandsSwiper = () => {
  return (
    <>
      <div className='w-full lg:px-40 md:px-20 px-10 mt-10'>
        <div className="px-6 py-10 bg-white">
          <h2 className="lg:text-[3rem] md:text-[2rem] font-extrabold leading-[1.1] mb-6">Integrated with brands <br /> that matter.</h2>
          <div className="bg-gradient-to-r from-[#fcfbfb] via-[#fcf6f8] to-[#fcfbfb] rounded-4xl py-8 ">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false, reverseDirection: false }}
              speed={3000}
              breakpoints={{
                320: { slidesPerView: 1 },   
                768: { slidesPerView: 2 }, 
                1024: { slidesPerView: 3 }, 
              }}>
              {brands.map((brand, index) => (
                <SwiperSlide key={index} className="flex justify-center mb-10">
                  <div className="flex items-center px-3 rounded-full shadow-md min-w-[290px] h-28 bg-white">
                    <div className={`w-22 h-22 flex items-center justify-center rounded-full text-white ${brand.bgColor} mr-3`}>
                      <div className={`rounded-full bg-blue-100 text-white font-bold text-[2rem] p-2 ${brand.color}`}>
                        {brand.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-600 mb-1">{brand.name}</h3>
                      <p className="text-[0.7rem] font-bold text-gray-400 leading-[1.1]">{brand.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Bottom row  */}
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false, reverseDirection: true }}
              speed={3000}
              breakpoints={{
                320: { slidesPerView: 1 },   
                768: { slidesPerView: 2 },  
                1024: { slidesPerView: 3 }, 
              }}>
              {brands.map((brand, index) => (
                <SwiperSlide key={index} className="flex justify-center mb-2 py-4">
                  <div className="flex items-center px-3 rounded-full shadow-md min-w-[290px] h-28 bg-white">
                    <div className={`w-22 h-22 flex items-center justify-center rounded-full text-white ${brand.bgColor} mr-3`}>
                      <div className={`rounded-full bg-blue-100 text-white font-bold text-[2rem] p-2 ${brand.color}`}>
                        {brand.icon}
                      </div>
                    </div>
                    <div className="flex-1 p-2">
                      <h3 className="font-bold text-lg text-gray-600 mb-1">{brand.name}</h3>
                      <p className="text-[0.7rem] font-bold text-gray-400 leading-[1.1]">{brand.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>


          </div>


        </div>
        <section className="text-center px-6 mt-15">
          {/* Heading */}
          <h2 className="lg:text-[2.9rem] md:text-[1.9rem] text-[1.5rem] font-extrabold leading-[1.1]">
            On a Mission to save <br />
            Businesses in the UAE{" "}
            <span className="text-red-600 " style={{ fontFamily: "'Patrick Hand', cursive", fontWeight: '900' }}>AED 15M</span> <br />
            and{" "}
            <span className="text-red-600" style={{ fontFamily: "'Patrick Hand', cursive", }}>173,000</span> work hours by the <br />end of{" "}
            <span className="text-red-600" style={{ fontFamily: "'Patrick Hand', cursive", }}>2025.</span>
          </h2>
          <p className="mt-6 text-gray-800 font-semibold text-xl max-w-[39rem] mx-auto">
            Businesses spend up to 7.5 minutes per order when handled manually
            while also paying up to 30% in commission to aggregators.
          </p>

          <button className="mt-4 text-sm bg-black text-white px-3 py-3 rounded-full font-semibold">
            Register interest
          </button>
        </section>
      </div>

    </>

  );
}

export default BrandsSwiper