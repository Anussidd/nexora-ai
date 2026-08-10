import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { Link } from "react-router-dom";
function Login() {
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const navigate = useNavigate();
    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setLoading(true);

        try {

            const data = await loginUser(email, password);

            localStorage.setItem("token", data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            navigate("/chat");

        } catch (error) {

            console.log("FULL ERROR:", error);

            console.log("Response:", error.response);

            console.log("Data:", error.response?.data);

            setError(
                error.response?.data?.message || "Login Failed"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6" >
            <div className="w-full max-w-md">
                {/* logo */}
                <h1 className="text-5xl font-bold text-white text-center" > Nexora AI </h1>
                <p className="text-slate-400 text-center mt-3 mb-8" >Think Faster. Learn Smarter</p>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 " >
                    <h2 className="text-3xl font-semibold text-white text-center  " >Welcome back Champ </h2>
                    <p className="text-slate-300 text-center mt-2" >Login to continue</p>
                    <form className="mt-8" onSubmit={handleSubmit} >

                        {/* Email */}

                        <div>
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
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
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
                                    ? "Logging In..."
                                    : "Continue →"
                            }
                        </button>
                        <p className="text-center text-slate-400 mt-6">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="text-cyan-400 hover:underline"
                            >
                                Register
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Login;