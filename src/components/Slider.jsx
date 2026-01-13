import React from 'react'
import { descriptions, images } from '../data'

const Slider = () => {
  return (
    <div>
      <div>
        <div>
            {images.map((image, i) => (
                <img key={i} src={image} width={500} />
            ))}
        </div>
        <div>{descriptions.map((desc, i) => (
            <p key={i}>{desc}</p>
        ))}</div>
      </div>
    </div>
  )
}

export default Slider
