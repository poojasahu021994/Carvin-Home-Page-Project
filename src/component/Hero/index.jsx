import metaTag from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Meta_tech.png"
import Landingpagephone from "../../assets/Landing Page Assets/Landing page phone1.png"
import Box1 from "../../assets/Landing Page Assets/Box1.png"

const Hero = () => {
  return (
    <div className=' w-full px-10 md:px-20 lg:px-40 lg:mt-15 md:mt-15 mt-8'>
      <div className="flex  justify-between items-center text-center lg:gap-3 gap-0">
        {/* right section */}
        <div className="flex flex-col justify-start items-start text-left gap-3 lg:w-[55%] md:w-[62%]">
          <div className="lg:text-[2.8rem] md:text-[1.7rem] text-[1.5rem] font-extrabold leading-[1.1] " style={{ fontFamily: ' "Montserrat", sans-serif' }}>Making Socail <br /> Commerce accessible <br /> in the MENA.</div>
          <div className="lg:text-[1.3rem] md:text-[1rem] font-semibold leading-[1.1] pr-15 font-montserrat text-gray-800"><p>Connect with your customers seamlessly through whatsapp and take orders or booking on your terms.</p></div>
          <div><button className="text-white bg-black border-2 border-black  lg:py-3 lg:px-4 md:py-3 md:px-4 py-2 px-4 rounded-full font-semibold lg:text-[0.8rem] md:text-[0.7rem] text-[0.75rem]">Register interest</button></div>
          <div className="mr-10 lg:h-[4.9rem] lg:w-[11rem] md:h-[3.5rem] md:w-[9rem] h-[3rem] w-[8rem]">
            <img src={metaTag} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        {/* left section */}
        <div className=" hidden md:block lg:w-[45%] md:w-[38%] relative mt-10">
          <div className="lg:h-[34rem] lg:w-[25rem] md:h-[27rem] md:w-[18rem] absolute lg:-top-72 md:-top-55 z-50">
            <img src={Landingpagephone} alt="" className="w-full h-full object-cover " />
          </div>
          <div className="">
            <img src={Box1} alt="" className=" lg:h-[9rem] lg:w-[15rem] md:h-[6rem] md:w-[12rem] absolute lg:-top-33 md:-top-26 lg:left-42 md:left-33 z-60" />
          </div>
        </div>
      </div>

    </div>

  )
}

export default Hero;