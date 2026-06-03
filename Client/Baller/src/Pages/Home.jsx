import React from 'react'
import {Link} from 'react-router-dom'
import Navbar from '../Components/Navbar'
import SlotCard from '../Components/SlotCard'
import SlotList from '../Components/SlotList'

const Home = () => {
  return (
        <div>
      <Navbar/>
      <h1>Book Your Basketball Slot 🏀</h1>
      <Link to={"/login"}>
            <button>Login</button>
      </Link>

     <Link to={"/register"}>
           <button>Register</button>
     </Link>
<SlotList/>
    </div>
  )
}

export default Home