import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';

export default function Register() {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            await api.post('/auth/send-otp', { email });
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/register', { name, email, password, otp });
            if (response.data.token) {
                login(response.data.token, response.data.user);
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please check your OTP and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[70vh] flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-[#1d70b8]">Register for OnlineSBI</h2>
                    <p className="text-sm text-gray-500 mt-2">
                        {step === 1 ? 'Create your new account' : 'Verify your email address'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm flex items-center">
                        <span className="font-semibold mr-2">Error:</span> {error}
                    </div>
                )}

                {step === 1 ? (
                    <form onSubmit={handleSendOTP} className="space-y-5" autoComplete="off">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                required
                                autoComplete="off"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1d70b8] focus:border-[#1d70b8] outline-none transition"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                autoComplete="off"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1d70b8] focus:border-[#1d70b8] outline-none transition"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="user@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                minLength={6}
                                autoComplete="new-password"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1d70b8] focus:border-[#1d70b8] outline-none transition"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#1d70b8] text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition disabled:opacity-70 flex justify-center items-center"
                        >
                            {isLoading ? 'Processing...' : 'Send Verification OTP'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="space-y-5" autoComplete="off">
                        <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-[#1d70b8] border border-blue-100">
                            We've sent a 6-digit verification code to <strong>{email}</strong>. It expires in 5 minutes.
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                            <input
                                type="text"
                                required
                                maxLength={6}
                                pattern="\d{6}"
                                autoComplete="one-time-code"
                                className="w-full px-4 py-3 text-center tracking-[1em] font-mono text-xl border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1d70b8] focus:border-[#1d70b8] outline-none transition"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                placeholder="------"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || otp.length !== 6}
                            className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-70 flex justify-center items-center"
                        >
                            {isLoading ? 'Verifying...' : 'Verify & Register'}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full text-gray-500 text-sm mt-4 hover:underline"
                        >
                            &larr; Back to edit details
                        </button>
                    </form>
                )}

                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-[#1d70b8] font-bold hover:underline">
                        Login here
                    </Link>
                </div>
            </div>
        </div>
    );
}
