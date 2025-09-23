import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

function Footer() {
  return (
    <footer className="">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div className=" ">
          <img className="mb-5 w-32" src={assets.logo} alt="dummyLogoDark" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+963 931852209</li>
            <li>sarayoussefysa@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr className='text-gray-200 ' />
      <p className="py-5 text-center text-sm  ">
        Copyright {new Date().getFullYear()} &copy; <span className='text-amber-900 '>sara youssef Dev</span>. All Right Reserved.
      </p>
    </footer>
  );
}

export default Footer