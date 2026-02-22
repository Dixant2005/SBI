import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, AlertOctagon } from 'lucide-react';

export default function Home() {
    const { user } = useAuth();

    return (
        <div className="flex flex-col bg-white">
            {/* Hero Banner Section */}
            <section className="relative bg-gradient-to-r from-blue-200 to-blue-50 py-16 px-4 md:px-12 border-b-2 border-blue-400">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center h-48 md:h-64 relative z-10">
                    <div className="z-10 text-center md:text-left mb-6 md:mb-0">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-[#1d70b8] italic tracking-tight opacity-80">
                            Personal Banking
                        </h1>
                    </div>
                    <div className="z-10 bg-white/20 w-full max-w-[280px] p-6 rounded-lg backdrop-blur-sm border border-white/40 shadow-xl">
                        {user ? (
                            <Link
                                to="/dashboard"
                                className="bg-[#1d70b8] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-800 transition shadow flex items-center justify-center space-x-2"
                            >
                                <span className="tracking-wide text-sm mx-auto">GO TO DASHBOARD</span>
                                <span className="bg-white text-[#1d70b8] rounded-full w-5 h-5 flex items-center justify-center leading-none text-sm font-bold">→</span>
                            </Link>
                        ) : (
                            <div className="flex flex-col space-y-3">
                                <Link
                                    to="/login"
                                    className="bg-[#1d70b8] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-800 transition shadow flex items-center justify-center space-x-2"
                                >
                                    <span className="tracking-wide text-sm mx-auto">CONTINUE TO LOGIN</span>
                                    <span className="bg-white text-[#1d70b8] rounded-full w-5 h-5 flex items-center justify-center leading-none text-sm font-bold">→</span>
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-white text-[#1d70b8] border-2 border-[#1d70b8] font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition shadow flex items-center justify-center space-x-2"
                                >
                                    <span className="tracking-wide text-sm mx-auto">NEW USER REGISTRATION</span>
                                </Link>
                            </div>
                        )}
                        <p className="text-sm font-semibold text-[#1d70b8] mt-4 text-center">
                            Dear Customer, OTP based login is<br />introduced for added security
                        </p>
                    </div>
                </div>
            </section>

            {/* Safety Info Section */}
            <section className="container mx-auto py-12 px-4">
                <p className="text-xs text-center text-gray-500 mb-8 border border-gray-200 p-2 bg-gray-50">
                    By clicking on "Continue to Login" button, you agree to the Terms of Service (Terms & Conditions) of usage of Internet Banking of SBI.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="border border-gray-200 shadow-sm p-6 text-center bg-gray-50 relative overflow-hidden group hover:shadow-md transition">
                        <div className="absolute top-0 left-0 border-t-[40px] border-l-[40px] border-t-green-500 border-l-transparent -ml-[20px] -mt-[20px] rotate-45"></div>
                        <CheckCircle className="absolute top-2 left-2 text-white w-5 h-5" />
                        <h3 className="text-green-600 font-bold mb-4">ALWAYS</h3>
                        <p className="text-sm text-gray-600">keep your computer<br />free of malware</p>
                    </div>

                    <div className="border border-gray-200 shadow-sm p-6 text-center bg-gray-50 relative overflow-hidden group hover:shadow-md transition">
                        <div className="absolute top-0 left-0 border-t-[40px] border-l-[40px] border-t-green-500 border-l-transparent -ml-[20px] -mt-[20px] rotate-45"></div>
                        <CheckCircle className="absolute top-2 left-2 text-white w-5 h-5" />
                        <h3 className="text-green-600 font-bold mb-4">ALWAYS</h3>
                        <p className="text-sm text-gray-600">change your passwords<br />periodically</p>
                    </div>

                    <div className="border border-gray-200 shadow-sm p-6 text-center bg-gray-50 relative overflow-hidden group hover:shadow-md transition">
                        <div className="absolute top-0 left-0 border-t-[40px] border-l-[40px] border-t-red-500 border-l-transparent -ml-[20px] -mt-[20px] rotate-45"></div>
                        <AlertOctagon className="absolute top-2 left-2 text-white w-5 h-5" />
                        <h3 className="text-red-600 font-bold mb-4">NEVER</h3>
                        <p className="text-sm text-gray-600">respond to any communication<br />seeking your passwords</p>
                    </div>

                    <div className="border border-gray-200 shadow-sm p-6 text-center bg-gray-50 relative overflow-hidden group hover:shadow-md transition">
                        <div className="absolute top-0 left-0 border-t-[40px] border-l-[40px] border-t-red-500 border-l-transparent -ml-[20px] -mt-[20px] rotate-45"></div>
                        <AlertOctagon className="absolute top-2 left-2 text-white w-5 h-5" />
                        <h3 className="text-red-600 font-bold mb-4">NEVER</h3>
                        <p className="text-sm text-gray-600">reveal your passwords or<br />card details to anyone</p>
                    </div>
                </div>
            </section>

            {/* Footer info box */}
            <section className="bg-gray-100 py-8 px-4 border-t border-gray-300">
                <h2 className="text-xl font-bold text-center text-[#1d70b8] mb-6">FOR YOUR OWN SECURITY</h2>
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-700">
                    <div className="bg-gray-200 p-2 font-semibold">
                        Please ensure the following before logging into OnlineSBI
                        <ul className="list-disc pl-5 mt-4 space-y-2 font-normal text-xs text-gray-600">
                            <li>The URL in your browser address bar begins with "https".</li>
                            <li>The address or status bar displays the padlock symbol.</li>
                            <li>Click the padlock to view and verify the security certificate.</li>
                        </ul>
                    </div>
                    <div className="bg-gray-200 p-2 font-semibold">
                        Beware of Phishing attacks
                        <ul className="list-disc pl-5 mt-4 space-y-2 font-normal text-xs text-gray-600">
                            <li>Phishing is a fraudulent attempt, usually made through email, phone calls, SMS etc seeking your personal and confidential information.</li>
                            <li>State Bank or any of its representative never sends you email/SMS or calls you over phone to get your personal information,password or one time SMS (high security) password.</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
