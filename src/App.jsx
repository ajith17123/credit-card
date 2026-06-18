import { useState } from "react";
import { useEffect } from "react";
import React from "react";
import { Routes, Route, HashRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';
import Home from './components/Home';

function App () {

useEffect(() => {
  AOS.init({
    duration: 1000,
    once: false,
  })
}, [] );

return (

<HashRouter>
  <Routes>
    <Route path="/" element= {< Home />}/>
  </Routes>
</HashRouter>

)

}

export default App;