import {BrowserRouter, Routes, Route} from 'react-router-dom'

import Home from './pages/home'
import About from './pages/about'
import Service from './pages/sevices'
import Contact from './pages/Contact'
import Login from './pages/login'
import Register from './pages/Register'

function App(){
  return(
   
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/service" element={<Service/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App