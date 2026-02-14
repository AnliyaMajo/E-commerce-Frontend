import React from 'react'
import './Offers.css'   
import exclusive_image from '../Assets/exclusive_image.png'

const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
       <h3>Exclusive </h3>
       <h3>Offers For You</h3>
       <p>ONLY ON BEST SELLERS PRODUCTS</p>
      </div>
      <div className="offers-right">
        <img src={exclusive_image} alt="Exclusive Offer" />
      </div>
    </div>
  )
}

export default Offers
