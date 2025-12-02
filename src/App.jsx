// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import FirstPage from './components/FirstPage/FirstPage'
import {Routes, Route} from 'react-router-dom'
import SecondPage from './components/SecondPage/SecondPage'
import ThirdPage from './components/thirdpage/thirdpage'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <FirstPage/>
    <Routes>
        <Route path='/' element={ <FirstPage /> } />
        <Route path='/secondpage' element={ <SecondPage /> } />
        <Route path='/thirdpage' element={ <ThirdPage /> } />
       
      </Routes>
    </>
  )
}

export default App
