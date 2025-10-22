import { useState } from 'react'
import Home from './component/Home'
import { Route, Routes } from 'react-router-dom'
import Chat from './component/Chat'
import Profile from './component/Profile'

function App() {
  

  return (
    <>
 <Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/chat/:id' element={<Chat/>}>
  <Route path='profile' element={<Profile/>}/>
  </Route> 
 </Routes>

 
 
  </>
    
  )
}

export default App
