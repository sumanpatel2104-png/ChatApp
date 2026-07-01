import React from 'react'
import Register from './pages/Register'
import Login from './pages/Login'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from './pages/Chat';
import Portfolio from './pages/portfolio/Portfolio';
import { io } from "socket.io-client";



function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='login' element={ <Login />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
