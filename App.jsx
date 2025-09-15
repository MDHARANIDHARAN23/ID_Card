import { useState } from 'react';
import Twowaybind from './Components/Twowaybind';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import './App.css'

function App() {
    return(
      <div>
        <BrowserRouter>
        <nav>
          <Link to={"/idform"}>ID Card</Link>
        </nav>
        <Routes>
          <Route path='/idform' element={<Twowaybind />}/>
        </Routes>
        </BrowserRouter>
      </div>
    )
  
}

export default App
