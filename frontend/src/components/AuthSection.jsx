import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Github, Sparkles, X, Loader2 } from 'lucide-react';
import { loginUser, registerUser } from '../services/api';

const AuthSection = ({ initialMode = 'login', onClose, onAuthSuccess }) => {
    const [isLogin, setIsLogin] = useState(initialMode === 'login');
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Basic frontend validation
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address');
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long');
            setLoading(false);
            return;
        }

        try {
            let result;
            if (isLogin) {
                result = await loginUser({ email: formData.email, password: formData.password });
            } else {
                result = await registerUser(formData);
            }

            if (result.status === 'success') {
                const { token, data } = result;
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(data.user));
                onAuthSuccess(data.user);
            } else {
                // Assuming API returns an error message in result.message for non-success status
                setError(result.message || 'Authentication failed');
            }
        } catch (err) {
            setError(err.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative w-full max-w-4xl mx-auto min-h-[600px] flex items-center justify-center py-12 px-4">
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky/10 rounded-full blur-3xl -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full bg-[rgba(15,15,25,0.7)] border border-border backdrop-blur-2xl rounded-3xl md:rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
                {/* Visual Side (Hidden on Mobile) */}
                <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue to-sky p-12 flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:20px_20px]" />
                    </div>

                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center mb-6">
                            <Sparkles className="text-white w-6 h-6" />
                        </div>
                        <h2 className="text-4xl font-[Orbitron] font-black text-white leading-tight">
                            THE ULTIMATE <br /> GAMING <br /> DESTINATION.
                        </h2>
                        <p className="text-white/80 mt-6 font-medium">
                            Join millions of players and discover thousands of free games instantly.
                        </p>
                    </div>

                    <div className="relative z-10 text-white/60 text-sm font-bold tracking-widest uppercase">
                        CRAZYY GAMES © 2024
                    </div>
                </div>

                {/* Form Side */}
                <div className="w-full md:w-1/2 p-8 md:p-12 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors text-muted hover:text-white"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="max-w-sm mx-auto">
                        <div className="mb-10 text-center md:text-left">
                            <h3 className="text-3xl font-[Orbitron] font-bold text-white mb-2">
                                {isLogin ? 'WELCOME BACK' : 'LEVEL UP'}
                            </h3>
                            <p className="text-muted text-sm uppercase tracking-widest font-bold">
                                {isLogin ? 'Enter your details to continue' : 'Create your account today'}
                            </p>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-bold uppercase tracking-wider text-center"
                            >
                                {error}
                            </motion.div>
                        )}

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-blue tracking-widest uppercase ml-1">Username</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                        <input
                                            name="username"
                                            type="text"
                                            required
                                            value={formData.username}
                                            onChange={handleChange}
                                            placeholder="GamerXYZ"
                                            className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue transition-all text-white placeholder:text-muted/50"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-blue tracking-widest uppercase ml-1">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="email@example.com"
                                        className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue transition-all text-white placeholder:text-muted/50"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-xs font-bold text-blue tracking-widest uppercase">Password</label>
                                    {isLogin && <button type="button" className="text-[10px] text-muted hover:text-blue uppercase tracking-tighter">Forgot Password?</button>}
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                    <input
                                        name="password"
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue transition-all text-white placeholder:text-muted/50"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-gradient-to-r from-blue to-sky text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue/20 hover:shadow-blue/40 mt-8 group disabled:opacity-50"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <span className="font-[Orbitron] uppercase tracking-widest">{isLogin ? 'Login' : 'Sign Up'}</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex-1 h-[1px] bg-border" />
                                <span className="text-[10px] text-muted font-bold uppercase tracking-widest">Social Connect</span>
                                <div className="flex-1 h-[1px] bg-border" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button className="flex items-center justify-center gap-3 py-3.5 border border-border rounded-2xl hover:bg-surface transition-colors">
                                    <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
                                    <span className="text-xs font-bold text-text uppercase tracking-widest">Google</span>
                                </button>
                                <button className="flex items-center justify-center gap-3 py-3.5 border border-border rounded-2xl hover:bg-surface transition-colors">
                                    <Github className="w-5 h-5 text-text" />
                                    <span className="text-xs font-bold text-text uppercase tracking-widest">GitHub</span>
                                </button>
                            </div>
                        </div>

                        <div className="mt-10 text-center">
                            <p className="text-muted text-xs font-bold uppercase tracking-widest mb-4">
                                {isLogin ? "Need an account?" : "Have an account?"}
                            </p>
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="px-8 py-2 border border-blue/30 rounded-full text-blue text-xs font-black uppercase tracking-widest hover:bg-blue hover:text-white transition-all duration-300"
                            >
                                {isLogin ? 'Create Profile' : 'Back to Login'}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthSection;
