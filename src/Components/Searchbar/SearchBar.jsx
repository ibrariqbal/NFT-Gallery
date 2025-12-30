import React from 'react'

export default function Searchbar({search,setSearch}) {
  return (
    <>
      <div className='serach-container'>
      <input type="text" name="" id="" placeholder='Search .....' value={search} onChange={(e)=>setSearch(e.target.value)} />
      </div>
    </>
  )
}
