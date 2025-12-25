import {Routes, Route} from 'react-router-dom'
import axios from 'axios'
import { Toaster } from 'react-hot-toast'

import Navbar from "./components/Navbar";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Post from "./pages/Post";
import Retrieve from "./pages/Retrieve";

axios.defaults.baseURL = 'http://localhost:8000'
axios.defaults.withCredentials = true

function App() {
  
  return (
    <>
      <Navbar/>
      <Toaster position='bottom-right' toastOptions={{duration: 2000}} />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/post" element={<Post />} />
        <Route path="/retrieve" element={<Retrieve />} />
        {/* Default route */}
        <Route path="*" element={<About/>} />
      </Routes>
    </>
  )
}

export default App
