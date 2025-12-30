import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Data } from './assets/Data/Data';
import Navbar from './Components/Navbar/Navbar';
import GalleryDetails from './Components/Gallery/GalleryDetails/GalleryDetails';
import Gallerymain from './Components/Gallery/Gallerymain/Gallerymain';
import Option from './Components/Option/Option';

export default function App() {
  const [search, setSearch] = useState('');
  const [price,setprice]=useState('')
  const FilterData = Data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if(price === 'low'){
    FilterData.sort((a, b) => a.price - b.price); // 
  } else if(price === 'high'){
    FilterData.sort((a, b) => b.price - a.price); 
  }

  return (
    <Router>
      <Navbar search={search} setSearch={setSearch} />
      <Option  price={price} setprice={setprice} />
      <Routes>
        <Route  path="/" element={<Gallerymain FilerData={FilterData} />}/>
        <Route path="/gallery-details/:id" element={<GalleryDetails />}/>
      </Routes>
    </Router>
  );
}
