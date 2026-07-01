import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";


function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();
  const login = async () => {
    try {
      const res = await API.post("/login", form);

      if(res.data.success == true) {
        // 🔐 token save
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userId", res.data.user.id);
        alert("Login success");
        navigate("/chat");
      }
      
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
    
    <h2 className="text-2xl font-bold text-center mb-6">
      Login
    </h2>

    {/* Email */}
    <input
      type="email"
      name="email"
      placeholder="Enter email"
      onChange={handleChange}
      className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Password */}
    <input
      type="password"
      name="password"
      placeholder="Enter password"
      onChange={handleChange}
      className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Button */}
    <button
      onClick={login}
      className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
    >
      Login
    </button>

  </div>
</div>
  );
}

export default Login;