import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { IndianRupee, RefreshCw } from 'lucide-react';
import api from '../api/api';

export default function Balance() {
    const { user } = useAuth();
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchBalance = async () => {
        setLoading(true);
        setError('');

        try {
            if (user && user.account) {
                const res = await api.get(`/account/balance/${user.account}`);
                setBalance(res.data.balance);
            } else {
                setError('Account details not found for this user.');
            }
        } catch (e) {
            setError('Failed to fetch account balance. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBalance();
    }, [user]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="bg-white rounded-xl shadow p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-[#1d70b8] mb-6 border-b border-gray-200 pb-2">Account Summary</h2>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Account Number (ID)</p>
                        <p className="text-lg font-mono text-gray-800">{user?.account}</p>
                    </div>
                    <div className="mt-6 md:mt-0 text-center md:text-right flex flex-col items-center md:items-end">
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Available Balance</p>

                        <div className="flex items-center text-4xl font-bold text-[#1d70b8]">
                            <IndianRupee className="w-8 h-8 mr-1" />
                            {loading ? (
                                <span className="text-gray-300">...</span>
                            ) : (
                                balance !== null ? balance.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : '0.00'
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={fetchBalance}
                        disabled={loading}
                        className="flex items-center text-sm font-semibold bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh Balance
                    </button>
                </div>
            </div>
        </div>
    );
}
