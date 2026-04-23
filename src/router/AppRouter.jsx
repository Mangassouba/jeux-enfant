import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Accueil from '../view/Accueil.jsx'
import Drapeau from '../view/Drapeau.jsx'

function AppRouter() {
  return (
    <div>

      <BrowserRouter>
      <Routes>
        <Route path='/' element= {<Accueil />} />
        <Route path='/drapeau' element= {<Drapeau />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default AppRouter
