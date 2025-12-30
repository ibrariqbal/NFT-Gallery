import React, { useState } from 'react'
import { Data } from '../../../assets/Data/Data'
import Navbar from '../../Navbar/Navbar'
import Gallerydesign from '../Gallerydesing/Gallerydesign'
export default function Gallerymain({search,setSearch, FilerData}) {
  return (
    <>
     <div className='gallery-container container'>
        <div className='gallery-maininner-design'>
            {
                FilerData.map((item)=>{
                    return(
                        <Gallerydesign className="" key={item.id} item={item} search={search} setSearch={setSearch}/>
                    )})}
        </div>
     </div>
    </>
  )
}
