import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import 'remixicon/fonts/remixicon.css'
import { ToastContainer } from 'react-toastify'
import Account from './pages/Account'

const App = () => {
  return (
    <div className='h-screen w-full'>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/account' element={<Account/>} />
      </Routes>
    </div>
  )
}

export default App
