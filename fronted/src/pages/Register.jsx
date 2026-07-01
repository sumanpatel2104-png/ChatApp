import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📩 Send OTP (email + password)
  const sendOtp = async () => {
    try {
      const res = await API.post("/register", {
        email: form.email,
        password: form.password,
      });

      alert(res.data?.message || "OTP sent successfully");

      // move to OTP step
      setStep(2);

    } catch (err) {
      console.log(err);
      alert(err?.response?.data?.message || err.message);
    }
  };

  // ✅ Verify OTP + Register
  const register = async () => {
    try {
      const res = await API.post("/verify-register-otp", {
        email: form.email,
        password: form.password,
        otp: form.otp,
      });

      alert(res.data.message);
      navigate("/login");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          Register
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
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* OTP (Step 2 only) */}
        {step === 2 && (
          <input
            type="text"
            name="otp"
            placeholder="Enter OTP"
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        )}

        {/* Button */}
        {step === 1 ? (
          <button
            onClick={sendOtp}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send OTP
          </button>
        ) : (
          <button
            onClick={register}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Register
          </button>
        )}
      </div>
    </div>
  );
}

export default Register;