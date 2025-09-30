import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import bgImage from "../assets/bg.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Registeration = () => {
  const navigate = useNavigate();

  // 🔹 input states
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState(null);
  const [address, setAddress] = useState("");

  // 🔹 error states
  const [errors, setErrors] = useState({});

  // 🔹 regex
  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^[0-9]+$/;
  const contactRegex = /^[0-9]{10,15}$/;

  // 🔹 field validation function
  const validateField = (field, value) => {
    let error = "";
    switch (field) {
      case "role":
        if (!value) error = "Please select a role";
        break;
      case "name":
        if (!nameRegex.test(value)) error = "Name must contain only alphabets";
        break;
      case "email":
        if (!emailRegex.test(value)) error = "Invalid email format";
        break;
      case "password":
        if (!passwordRegex.test(value)) error = "Password must be numbers only";
        else if (value.length < 6)
          error = "Password must be at least 6 digits";
        break;
      case "contactNumber":
        if (value && !contactRegex.test(value))
          error = "Contact number must be 10–15 digits";
        break;
      case "address":
        if (!value.trim()) error = "Address is required";
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
    return error === "";
  };

  // 🔹 full form validation
  const validateForm = () => {
    const checks = [
      validateField("role", role),
      validateField("name", name),
      validateField("email", email),
      validateField("password", password),
      validateField("contactNumber", contactNumber),
      validateField("address", address),
    ];
    return checks.every(Boolean);
  };

  // 🔹 submit handler
  const handleRegisteration = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix errors before submitting");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("role", role);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("contactNumber", contactNumber);
      formData.append("description", description);
      formData.append("address", address);
      if (logo) {
        formData.append("logoImg", logo);
      }

      const response = await axios.post(
        "http://localhost:2000/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);
      toast.success("Registration successful");
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.data?.message) {
        toast.error(err.response.data.message);
      } else {
        console.error("Error updating profile:", err);
      }
    }
  };

  return (
    <>
      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="bg-[#a3a3a373] p-8 rounded shadow-md w-full max-w-md">
          <ToastContainer position="top-right" autoClose={3000} />

          <h2 className="text-2xl font-semibold mb-8 text-center text-gray-800">
            Register First
          </h2>

          <form
            className="space-y-4"
            onSubmit={handleRegisteration}
            encType="multipart/form-data"
          >
            {/* Role */}
            <div>
              <select
                className={`w-full px-4 py-2 border ${
                  errors.role ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600 
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  validateField("role", e.target.value);
                }}
              >
                <option value="">Select Role</option>
                <option value="organizer">Organizer</option>
                <option value="exhibitor">Exhibitor</option>
                <option value="attendee">Attendee</option>
              </select>
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role}</p>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Name
              </label>
              <input
                type="text"
                required
                className={`w-full px-4 py-2 border ${
                  errors.name ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  validateField("name", e.target.value);
                }}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Email
              </label>
              <input
                type="email"
                required
                className={`w-full px-4 py-2 border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validateField("email", e.target.value);
                }}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Password (numbers only)
              </label>
              <input
                type="password"
                required
                className={`w-full px-4 py-2 border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validateField("password", e.target.value);
                }}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Contact Number
              </label>
              <input
                type="text"
                className={`w-full px-4 py-2 border ${
                  errors.contactNumber ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={contactNumber}
                onChange={(e) => {
                  setContactNumber(e.target.value);
                  validateField("contactNumber", e.target.value);
                }}
              />
              {errors.contactNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.contactNumber}
                </p>
              )}
            </div>

            {/* Logo */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Logo
              </label>
              <input
                type="file"
                name="logoImg"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md"
                onChange={(e) => setLogo(e.target.files[0])}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Description
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Address */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">
                Address
              </label>
              <input
                type="text"
                required
                className={`w-full px-4 py-2 border ${
                  errors.address ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none text-gray-600
                focus:ring-2 focus:ring-yellow-500 focus:border-transparent shadow-lg text-lg bg-white/30 backdrop-blur-md`}
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  validateField("address", e.target.value);
                }}
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-amber-500 text-white py-2 rounded hover:bg-neutral transition-all duration-500"
            >
              Register
            </button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-gray-800">Already have an account?</span>{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registeration;
