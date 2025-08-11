import React from 'react'
import './Card.css'
export const Card = ({img,text,img2,text2,text3}) => {
  return (
    <div className="Card">
        
         <div className="hover"> 
 <img src={img} alt="" />
       <h5>{text}</h5>
       <div className="imgmmm">
 <img className='img222' src={img2} alt="" />
   <p className="p1">{text2}</p>
   </div>
   <p className="p2">{text3}</p>
    </div>
    </div>
  )
}