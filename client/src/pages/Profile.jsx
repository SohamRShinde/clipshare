import { useEffect} from "react";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";


export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  useEffect(() => {
    console.log("User state is now:", user);
  }, [user]);

  return (
  <div className="flex justify-center items-center min-h-screen bg-gray-950 text-white p-6">
    <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-800">
      <h1 className="text-3xl font-semibold text-center text-teal-400 mb-8">
        Profile
      </h1>

      <div className="space-y-6">
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 uppercase tracking-wider">Username</p>
          <p className="text-lg font-medium text-teal-300">{user.name}</p>
        </div>

        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 uppercase tracking-wider">Email</p>
          <p className="text-lg font-medium text-teal-300">{user.email}</p>
        </div>
      </div>
    </div>
  </div>
);

}
