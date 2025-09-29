import { useState } from "react";
import Navlogo from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/logocravinblack1.png"
import { IoIosArrowDown } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="w-full px-10 md:px-20 lg:px-40 mt-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="lg:h-[4rem] lg:w-[10rem] md:h-[2.5rem] md:w-[6rem] h-[2.5rem] w-[6rem]">
          <img
            src={Navlogo}
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3 font-semibold lg:text-[0.8rem] md:text-[0.7rem]">
          <div className="flex items-center gap-1 cursor-pointer">
            Solutions <IoIosArrowDown className="mt-1 " />
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            Use Cases <IoIosArrowDown className="mt-1" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            About Us <IoIosArrowDown className="mt-1" />
          </div>
          <div className="cursor-pointer">Support</div>

          <div className="border-l h-5 border-gray-300 mx-2"></div>

          <button className="lg:text-xs md:text-[0.5rem] border-2 border-black py-2 md:px-2 lg:px-3  rounded-full">
            justcravin.com
          </button>
          <button className="text-white bg-black border-2 border-black py-2 md:px-2 lg:px-3 rounded-full font-semibold
           lg:text-xs md:text-[0.6rem]">
            Register Interest
          </button>
        </div>
        {/* Mobile view */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 border rounded-md"
          >
            {isOpen ? (
              <RxCross2 className="w-6 h-6" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 6.75h15m-15 5.25h15m-15 5.25h15"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-3 text-sm font-semibold">
          <div className="flex items-center gap-1 cursor-pointer">
            Solutions <IoIosArrowDown />
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            Use Cases <IoIosArrowDown />
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            About Us <IoIosArrowDown />
          </div>
          <div className="cursor-pointer">Support</div>
          <div className="flex flex-col justify-center gap-4">
            <button className="w-[35%] text-xs border-2 border-black py-2 rounded-full">
              justcravin.com
            </button>
            <button className="w-[35%] text-white bg-black border-2 border-black py-2 rounded-full font-semibold text-xs">
              Register Interest
            </button>
          </div>

        </div>
      )}
    </div>
  )
}

export default Navbar;