import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (password !== confirmPassword) {

            setError("Passwords do not match");

            return;

        }

        setLoading(true);

        try {

            await registerUser(name, email, password);

            navigate("/login");

        } catch (error) {

            setError(
                error.response?.data?.message || "Registration Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

            <div className="w-full max-w-md">

                {/* Logo */}

                <h1 className="text-5xl font-bold text-white text-center">

                    Nexora AI

                </h1>

                <p className="text-slate-400 text-center mt-3 mb-8">

                    Think Faster. Learn Smarter

                </p>

                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

                    <h2 className="text-3xl font-semibold text-white text-center">

                        Create Account

                    </h2>

                    <p className="text-slate-300 text-center mt-2">

                        Join Nexora AI today

                    </p>

                    <form className="mt-8" onSubmit={handleSubmit}>

                        {/* Name */}

                        <div>

                            <label className="block text-slate-300 mb-2">

                                Full Name

                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 outline-none"
                            />

                        </div>

                        {/* Email */}

                        <div className="mt-5">

                            <label className="block text-slate-300 mb-2">

                                Email

                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 outline-none"
                            />

                        </div>

                        {/* Password */}

                        <div className="mt-5">

                            <label className="block text-slate-300 mb-2">

                                Password

                            </label>

                            <input
                                type="password"
                                placeholder="Create password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 outline-none"
                            />

                        </div>

                        {/* Confirm Password */}

                        <div className="mt-5">

                            <label className="block text-slate-300 mb-2">

                                Confirm Password

                            </label>

                            <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 outline-none"
                            />

                        </div>

                        {

                            error && (

                                <p className="text-red-400 text-sm mt-4">

                                    {error}

                                </p>

                            )

                        }

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-8 bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-500 text-white py-3 rounded-xl font-semibold transition duration-300 cursor-pointer"
                        >

                            {

                                loading

                                    ? "Creating Account..."

                                    : "Register →"

                            }

                        </button>

                        <p className="text-center text-slate-400 mt-6">

                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="text-cyan-400 hover:underline"
                            >

                                Login

                            </Link>

                        </p>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default Register;