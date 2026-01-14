import React, { useState } from 'react'
import { descriptions, images } from '../data'
import { ArrowLeft, ArrowRight } from 'lucide-react';

const getRandomNumber = () => Math.floor(Math.random() * 41) - 20;

const Slider = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative">
      <div className="flex gap-x-24 lg:items-start items-center lg:flex-row flex-col">
        <div className="sm:w-[400px] sm:h-[400px] w-[200px] h-[200px] relative">
          {images.map((image, i) => (
            <img
              key={i}
              src={image}
              width={500}
              className={`absolute w-full h-full object-cover rounded-3xl transition-all duration-300 ${i === index ? "activeImg" : "inactiveImg"}`}
              style={{transform: `rotate(${index === i ? 0 : getRandomNumber()}deg)`}}
            />
          ))}
        </div>
        <div className="relative sm:w-[400px] w-[320px] mt-20 lg:mt-5">
          {descriptions.map((desc, i) => (
            <p 
            key={i}
            className={`text-center sm:text-xl text-gray-600 absolute transition-all duration-300  ${i === index ? "activeDesc delay-200" : "inactiveDesc"}`}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>
      <div className="mt-46 lg:absolute lg:-bottom-20 lg:left-1/2 lg:-translate-x-1/2 flex justify-center gap-x-5">
        <button 
        className="bg-gray-200 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-300 transition-colors"
        onClick={() => setIndex((prev) => (
          prev === 0 ? images.length - 1 : prev - 1
        ))}
        >
          <ArrowLeft size={18} className="pointer-events-none" />
        </button>
        <button 
        className="bg-gray-200 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-300 transition-colors"
        onClick={() => setIndex((prev) => (
          prev === images.length - 1 ? 0 :  prev + 1
        ))}
        >
          <ArrowRight size={18} className="pointer-events-none" />
        </button>
      </div>
    </div>
  )
}

export default Slider
