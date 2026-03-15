import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'

import Footer from './component/Footer'
import Home from './component/Home'
import Menus from './component/Menus'
import React from 'react'

function App() {
  return (
    <Router>
      <div className="App">
        <Menus/>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  )
}

export default App