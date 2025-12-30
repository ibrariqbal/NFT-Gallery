import React from 'react'
import Searchbar from '../Searchbar/Searchbar'

export default function Navbar({search,setSearch}) {
  return (
    <>
     <nav className='main-nav'>

        <div className='inner-nav container'>
             <div className='inner-nav1'><h1>NFT Gallery</h1></div>
             <div className='inner-nav2'><Searchbar search={search} setSearch={setSearch} /></div>
        </div>

     </nav>
    </>
  )
}
