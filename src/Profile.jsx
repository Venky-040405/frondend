import React from 'react'
import './CreateAccount.css'
const Profile = (props) => {
  return (
    <div className='start'>
        <div className='Pi'>
          <i class="fa-solid fa-circle-user"></i>
          <h2 id='h1'>Profile</h2>
          <p id='pp'>{props.datass}</p>
          <p id='pii'>successfully completed <i id='pi' class="fa-solid fa-thumbs-up"></i></p>
        </div>
    </div>
  )
}

export default Profile