import React from 'react'

export default function Option({price,setprice}) {
  return (
    <>
     <div className='option-container'>
        <select className='container' name="" id="" value={price} onChange={(e)=>setprice(e.target.value)}>
        <option value="low">Sort by Low Price</option>
        <option value="high">Sort by High Price</option>
        </select>
     </div>
    </>
  )
}
