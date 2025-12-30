import React from 'react';
import { useParams } from 'react-router-dom';
import { Data } from '../../../assets/Data/Data';

export default function GalleryDetails() {
    const { id } = useParams(); 
    const item = Data.find(item => item.id.toString() === id); 

    if (!item) {
        return <h2>Item not found</h2>
    }

    return (
        <div className='gallery-details container'>
            <div className=''><img src={item.img} alt={item.name}/></div>
            
            <div className='gallery-details1'>
            <h1>{item.name}</h1>
            <p>{item.description}</p> 
            <h3><span>PKR:</span>{item.price}</h3>
            </div>
            
        </div>
    )
}
