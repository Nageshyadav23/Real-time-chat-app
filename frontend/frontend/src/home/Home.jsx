import React from 'react'
import { useAuth } from '../context/Authcontext.jsx'
import Sidebar from "./components/Sidebar.jsx"
import MessageContainer from "./components/MessageContainer.jsx"

const Home=()=> {
  const {authUser}=useAuth();
  return (
  <div className="home">
     <div className="hsidebar">
      <Sidebar/>
      </div>
      <div className="hmsgcon">

     <MessageContainer/>
      </div>
  </div>

  )
}

export default Home;
