import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import Users from './pages/Users'
import Profile from './pages/Profile/Profile'
import React from 'react'
import Navigation from './components/Shared/Navigation'

function App() {  
  return (
    <>
        <BrowserRouter>
        <Navigation></Navigation>
        <Routes>
        <Route path="/" element={<Home></Home>}></Route>
                  <Route path="/jobs" element={<Jobs></Jobs>}></Route>
                  <Route path="/users" element={<Users></Users>}></Route>
                  <Route path="/profile" element={<Profile></Profile>}></Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
