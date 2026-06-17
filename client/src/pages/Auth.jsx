import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Auth() {
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isLogin) {
                const response = await axios.post(
                    "http://localhost:5000/api/users/login",
                    {
                        email: formData.email,
                        password: formData.password,
                    }
                );

                alert(response.data.message);

                navigate("/dashboard");
            } else {
                const response = await axios.post(
                    "http://localhost:5000/api/users/register",
                    formData
                );

                alert(response.data.message);

                setIsLogin(true);

                setFormData({
                    name: "",
                    email: "",
                    password: "",
                });
            }
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-600">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">

                <h1 className="text-3xl font-bold text-center text-emerald-600 mb-2">
                    🤖 AI Content Manager
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    {isLogin
                        ? "Welcome back!"
                        : "Create your account"}
                </p>

                {/* Toggle Buttons */}
                <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-2 rounded-lg transition ${
                            isLogin
                                ? "bg-emerald-600 text-white"
                                : "text-gray-600"
                        }`}
                    >
                        Login
                    </button>

                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-2 rounded-lg transition ${
                            !isLogin
                                ? "bg-emerald-600 text-white"
                                : "text-gray-600"
                        }`}
                    >
                        Register
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>

                    {!isLogin && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg mb-4"
                            required
                        />
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg mb-4"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg mb-6"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition"
                    >
                        {isLogin
                            ? "Login"
                            : "Register"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Auth;