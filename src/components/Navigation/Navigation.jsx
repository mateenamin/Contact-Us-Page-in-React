import React from 'react'
import styles from './Navigation.module.css'
const Navigation = () => {
  console.log(styles);
  
  return (
    <div>
      <nav className= {`${styles.Navigation} container` }>
        <div className='logo  '>
            <img src="/images/Frame1.png" alt="logo" />
        </div>
        <ul>
            <li>Home</li>
             <li>About </li>
              <li>Contact Us</li>
               
        </ul>
      </nav>
    </div>
  )
}

export default Navigation
