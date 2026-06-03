
import Home from "./Pages/Home"
import Login from"./Pages/Login"
import Register from "./Pages/Register"
import Dashboard from "./Pages/Dashbaord"
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {


  return (
  
 <Routes>
      <Route path="/" element={<Home/>} />
        <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
    </Routes>
    
  

  )
}

export default App
