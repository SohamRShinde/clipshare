import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../AuthContext"; 
import {toast} from 'react-hot-toast'

export default function Retrieve() {
  const [code, setCode] = useState("");
  const [post, setPost] = useState(null);
  const { user } = useContext(AuthContext); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPost(null);

    if (!user) {
      toast.error("You must be logged in to retrieve posts.");
      return;
    }

    if (!code) {
      toast.error("Please enter a code.");
      return;
    }

    try {
      const res = await axios.post("/retrieve",
        { code, username: user?.name }, // send username explicitly
        { withCredentials: true }
      );

      setPost(res.data);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "No post found with this code.");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
    <div className="max-w-md w-full bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-800">
      <h2 className="text-3xl font-semibold text-teal-400 mb-6 text-center">
        Retrieve Post
      </h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Access Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-400 text-white focus:ring-2 focus:ring-teal-400 focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-teal-600 py-2 rounded-lg font-semibold transition shadow-md"
        >
          Retrieve
        </button>
      </form>

      {post && (
        <div className="mt-6 p-4 bg-gray-800 border border-teal-600 text-teal-300 rounded-lg">
          <h3 className="font-bold text-teal-400 mb-2">Message:</h3>
          <p className="text-gray-200 leading-relaxed">{post.message}</p>
        </div>
      )}
    </div>
  </div>
);

}



// export default function Retrieve() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
//         <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">Retrieve Post</h2>
//         <form className="space-y-4">
//           <input type="text" placeholder="Enter Access Code"
//             className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400" />
//           <button type="submit"
//             className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">Retrieve</button>
//         </form>
//       </div>
//     </div>
//   );
// }
