import React from 'react'
import { Link } from 'react-router-dom'
export default function Gallerydesign({item}) {
  return (
    <>
      <div className='gallery-design'>
        <Link style={{textDecoration:'none'}} to={`/gallery-details/${item.id}`}>
         <img src={item.img} alt=""/>
         <h1>{item.name}</h1>
         <h3><span>PKR:</span>{item.price}</h3>
         </Link>
      </div>
    </>
  )
}
