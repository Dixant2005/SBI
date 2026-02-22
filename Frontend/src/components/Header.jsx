import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, User } from 'lucide-react';
import logo from '../png/logosbi.png';

export default function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white">
            {/* Top utility bar */}
            <div className="border-b border-gray-200 py-2">
                <div className="container mx-auto px-4 flex justify-between items-center text-xs text-gray-600">
                    <div className="flex items-center space-x-2">
                        <Link to="/">
                            <img src={logo} alt="SBI Online" className="h-10" />
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <a href="#" className="hover:underline">Skip to main content</a>
                        <span className="text-gray-300">|</span>
                        <a href="#" className="hover:underline">About OnlineSBI</a>
                        <span className="text-gray-300">|</span>
                        <a href="#" className="hover:underline">Forms</a>
                        <span className="text-gray-300">|</span>
                        <a href="#" className="hover:underline pl-2 border-l border-gray-300">Language ▾</a>
                    </div>
                </div>
            </div>

            {/* Main navigation bar (Blue) */}
            <nav className="bg-[#1d70b8] text-white shadow">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <ul className="flex space-x-1 sm:space-x-6 text-sm font-semibold overflow-x-auto whitespace-nowrap py-3">
                        <li><Link to="/" className="hover:text-blue-200">Home</Link></li>
                        <li className="hidden sm:block"><a href="#" className="hover:text-blue-200">Products & Services</a></li>
                        <li className="hidden sm:block"><a href="#" className="hover:text-blue-200">How Do I (Help)</a></li>

                        {user && (
                            <>
                                <li><Link to="/dashboard" className="hover:text-blue-200 pl-4 border-l border-blue-400">Dashboard</Link></li>
                                <li><Link to="/transfer" className="hover:text-blue-200">Money Transfer</Link></li>
                                <li><Link to="/balance" className="hover:text-blue-200">Balance</Link></li>
                            </>
                        )}
                    </ul>

                    <div className="flex items-center space-x-4 py-2">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm font-medium hidden sm:block">Welcome, {user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center text-sm font-bold bg-white text-[#1d70b8] px-3 py-1 rounded hover:bg-gray-100 transition-colors"
                                >
                                    <LogOut className="w-4 h-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link
                                    to="/login"
                                    className="flex items-center text-sm font-bold bg-white text-[#1d70b8] border border-[#1d70b8] px-4 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <User className="w-4 h-4 mr-1" />
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="flex items-center text-sm font-bold bg-white text-[#1d70b8] border border-[#1d70b8] px-4 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}
