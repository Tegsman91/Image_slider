import React, { useState } from 'react'
import { descriptions, images } from '../data'
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Slider = () => {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="flex gap-x-20 lg:items-start items-center lg:flex-row flex-col">
        <div className="sm:w-[400px] sm:h-[400px] w-[200px] h-[200px] relative">
          {images.map((image, i) => (
            <img
              key={i}
              src={image}
              width={500}
              className={`absolute w-full h-full object-cover rounded-3xl ${i === index ? "activeImg" : "inactiveImg"}`}
            />
          ))}
        </div>
        <div className="relative sm:w-[400px] w-[320px] mt-10 lg:mt-5">
          {descriptions.map((desc, i) => (
            <p 
            key={i}
            className={`text-center sm:text-xl text-gray-600 absolute  ${i === index ? "activeDesc" : "inactiveDesc"}`}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0">
        <button>
          <ArrowLeft size={18} />
        </button>
        <button>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}

export default Slider
