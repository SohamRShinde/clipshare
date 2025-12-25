import { useContext, useState } from 'react'
import axios from 'axios'
import {toast} from 'react-hot-toast'
import { Link,useNavigate } from 'react-router-dom'
import { AuthContext } from "../AuthContext";

export default function Login() {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate()
  const[data, setData] = useState({
    email: '',
    password: '',
  })
  
  const loginUser = async (e) => {
    e.preventDefault()
    const {email, password} = data
    try {
      const { data } = await axios.post('/login', {
        email,
        password
      })
      setUser(data);
      setData({
        email: '',
        password: '',
      })
      navigate('/post')
    } catch (error) {
      toast.error(error.response.data.error)
      console.log(error)
    }
  }

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
    <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-800">
      <h1 className="text-3xl font-semibold text-center text-teal-400 mb-6">
        Welcome Back to ClipShare
      </h1>

      <form className="space-y-5" onSubmit={loginUser}>
        <div>
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-teal-600 py-2 rounded-lg font-semibold transition shadow-md"
        >
          Login
        </button>
      </form>

      <p className="text-center text-gray-400 text-sm mt-5">
        Don’t have an account?{" "}
        <Link to="/register" className="text-teal-400 hover:text-teal-300 font-medium transition">
          Register
        </Link>
      </p>
    </div>
  </div>
);
;
}
