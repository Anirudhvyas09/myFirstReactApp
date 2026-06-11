import React from 'react'
import '../css/header.css'

const Header = ({data}) => {
    console.log(data);
    function handleclick(){
        
    }
  return (
    <nav className="navbar">
      <h2>{data}</h2>
      <button className="logout-btn" onClick={handleclick}>Logout</button>
    </nav>
  )
}

export default Header