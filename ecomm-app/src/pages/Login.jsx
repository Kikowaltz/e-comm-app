import { useState } from "react";
import api from "../api/axios.js";
import { useAuth } from '../context/AuthContext.jsx';
import { Navigate, useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { user, login, isAdmin } = useAuth();
    const navigate = useNavigate();

    if (user) return <Navigate to={isAdmin ? '/admin' : '/'} replace />;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const { data } = await api.post('/auth/login', { email, password });
                login(data);
                navigate(data.isAdmin ? '/admin' : '/');
          
        } catch (error) {
            setError(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white p-10 rounded-xl shadow-xl shadow-slate-900/10 border border-slate-100">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Sign in to your account</h2>
                    </div>
                    
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg" role="alert">
                            <p>{error}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                            <input 
                                type="email" 
                                placeholder="you@example.com" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 
                                focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition-colors"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 
                                focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition-colors"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full py-2.5 px-4 bg-cyan-700 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors
                        cursor-pointer"
                    >
                        Sign In
                    </button>
                    <p className="text-center">Don't have an account? <Link className="text-gray-500 underline hover:text-gray-700" to="/register">Sign up</Link></p>
                </form>
            </div>
        </div>

  );
};
export default Login;