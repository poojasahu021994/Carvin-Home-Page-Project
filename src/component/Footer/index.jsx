import React from 'react'
import { TbBrandFacebook } from "react-icons/tb";
import { RiTwitterXFill } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FiYoutube } from "react-icons/fi";
import { IoLogoLinkedin } from "react-icons/io5";
import Navlogo from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/logocravinblack1.png"
import metaTag from "../../assets/Landing Page Assets/Logos-20250203T074754Z-001/Logos/Meta_tech.png"

const Footer = () => {
    return (
        <footer className="bg-white text-black w-full lg:px-40 md:px-20 px-10 py-12">
            {/* Top Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">

                <div className="lg:col-span-2 md:col-span-4">
                    <div className="h-[4rem] w-[9rem] md:h-[6rem] md:w-[10rem] lg:h-[6rem] lg:w-[12rem] lg:mb-4 mb-0">
                        <img src={Navlogo} alt="Cravin Logo" className="w-full h-full object-cover" />
                    </div>
                    <p className="text-sm mb-3 leading-[1.4]">
                        Sign up for the latest Cravin News, <br /> Updates and promotions.
                    </p>
                </div>

                {/* Solutions */}
                <div>
                    <h3 className="font-bold lg:text-lg md:text-[1rem]">Solutions</h3>
                    <ul className="text-sm leading-[1.8] text-gray-700">
                        <li><a href="#">Cravin Food</a></li>
                        <li><a href="#">Cravin Sports</a></li>
                        <li><a href="#">Cravin Commerce</a></li>
                    </ul>
                </div>

                {/* Use Cases */}
                <div>
                    <h3 className="font-bold lg:text-lg md:text-[1rem]">Use Cases</h3>
                    <ul className="text-sm leading-[1.8] text-gray-700">
                        <li><a href="#">Restaurants</a></li>
                        <li><a href="#">Sports Facilities</a></li>
                        <li><a href="#">E-commerce brands</a></li>
                    </ul>
                </div>

                {/* About Us & Support */}
                <div className="flex flex-col sm:flex-row gap-8">
                    <div>
                        <h3 className="font-bold lg:text-lg md:text-[1rem]">About Us</h3>
                        <ul className="text-sm leading-[1.8] text-gray-700">
                            <li><a href="#">About Cravin</a></li>
                            <li><a href="#">News</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold lg:text-lg md:text-[1rem]">Support</h3>
                        <ul className="text-sm leading-[1.8] text-gray-700">
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Newsletter Form & Meta Logo */}
            <div className='flex justify-between items-center'>
                <form className="flex flex-col justify-center items-start gap-2">
                    <input type="text" placeholder="Enter your whatsapp number*" className="border border-gray-400 rounded-xl px-6 py-1 w-full sm:w-auto placeholder:text-[0.6rem]" />
                    <button className="bg-black text-white rounded-full text-sm px-4 py-2"> Submit </button>
                </form>
                <div className='h-[4rem] w-[10rem] mt-5'>
                    <img src={metaTag} alt="Meta Tech Provider" className="w-full h-full object-cover" />
                </div>
            </div>

            {/* Bottom Row */}
            <div className="mt-4 flex flex-col md:flex-row items-center justify-between border-t-3 border-gray-700 pt-4">
                {/* Social Icons */}
                <div className="flex lg:gap-4 md:gap-3 mt- text-sm">
                    {[<TbBrandFacebook />, <RiTwitterXFill />, <FiYoutube />, <IoLogoLinkedin />, <FaInstagram />,].map((icon, index) => (<a key={index} href="#" className="flex items-center justify-center w-6 h-6 rounded-full bg-black text-white" >
                        {icon}
                    </a>))}
                </div>
                {/* Copyright */}
                <p className="text-[0.6rem] text-gray-700 font-medium mt-4 md:mt-0"> Copyright © 2025 Cravin Technologies. All Rights Reserved. </p>
                {/* Links */}
                <div className="flex gap-4 text-[0.65rem] font-medium text-gray-700 mt-2 md:mt-0">
                    <a href="#">Privacy</a>
                    <span>|</span>
                    <a href="#">Terms Of Use</a>
                </div>

            </div>
        </footer>
    )
}

export default Footer
