import React from 'react'
import "../Nav/Nav.css"
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
    <>
    <div className="nav">
        <div className="rightNav">
           <img src="https://pentagonspace.in/_nuxt/PentagonLogo.CLFPXG1l.png" alt="LOGo" />
        </div>
        <div className="leftNav">
            
            <Link className='add' to={'/add'}> <h1>Add</h1></Link>
            <Link className='view'to={'/view'}><h1>View</h1></Link>
        </div>

    </div>
    
    </>
  )
}

export default Nav