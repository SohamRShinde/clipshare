import { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../AuthContext";
import { toast } from "react-hot-toast";

export default function Post() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState(null);
  const { user } = useContext(AuthContext)

  const generateCode = () => {
    return Math.floor(10000 + Math.random() * 90000); // 5-digit number
  };

  const sharePost = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('Login to share')
      return;
    }

    if (!message) {
      alert("Please write a message before sharing.");
      return;
    }

    const postCode = generateCode();

    try {
      const res = await axios.post("/post", {
        usernames: username ? username.split(",").map((u) => u.trim()).filter(u => u !== "") : [],
        message,
        code: postCode,
      });

      if (res.status === 201) {
        setCode(postCode);
        setUsername("");
        setMessage("");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to share post.");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
    <div className="max-w-xl w-full bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-800">
      <h2 className="text-3xl font-semibold text-teal-400 mb-6 text-center">
        Create a Post
      </h2>

      <form className="space-y-5" onSubmit={sharePost}>
        <input
          type="text"
          placeholder="Recipient Username(s) (comma separated)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
        />

        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none h-36 resize-none"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-teal-600 py-2 rounded-lg font-semibold transition shadow-md"
        >
          Share Post
        </button>
      </form>

      {code && (
        <div className="mt-6 p-4 bg-gray-800 border border-teal-600 text-teal-300 rounded-lg text-center">
          <p>
            Your retrieval code:{" "}
            <span className="font-bold text-teal-400">{code}</span>
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Use this code to access your post later.
          </p>
        </div>
      )}
    </div>
  </div>
);

}

