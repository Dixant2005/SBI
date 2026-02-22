import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck } from 'lucide-react';
import api from '../api/api';

export default function Transfer() {
    const { user } = useAuth();
    const [toAccountEmail, setToAccountEmail] = useState('');
    const [amount, setAmount] = useState('');
    const [password, setPassword] = useState('');

    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');
    const [receipt, setReceipt] = useState(null);

    const handleTransfer = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            // 1. Verify User Password first for security
            try {
                await api.post('/auth/login', {
                    email: user.email,
                    password: password
                });
            } catch (authErr) {
                throw new Error("Invalid profile password. Transaction aborted.");
            }

            // 2. Execute Transaction
            const idempotencyKey = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

            const res = await api.post('/transaction', {
                fromAccount: user.email, // Passing email as we updated backend to handle it
                toAccount: toAccountEmail,
                amount: Number(amount),
                idempotencyKey
            });

            setStatus('success');
            setMessage(res.data.message || 'Transfer successful!');
            setReceipt(res.data.transaction);

            // Reset form
            setToAccountEmail('');
            setAmount('');
            setPassword('');

        } catch (err) {
            setStatus('error');
            setMessage(err.response?.data?.message || err.message || 'Transfer failed. Check target account details and balance.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="bg-white rounded-xl shadow p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-[#1d70b8] mb-6 border-b border-gray-200 pb-2">Fund Transfer</h2>

                {status === 'success' && receipt && (
                    <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-lg mb-8">
                        <div className="flex items-center mb-4">
                            <ShieldCheck className="w-6 h-6 mr-2 text-green-600" />
                            <h3 className="text-lg font-bold">Transaction Successful</h3>
                        </div>
                        <p className="mb-2"><strong>Transaction Ref:</strong> {receipt._id}</p>
                        <p className="mb-2"><strong>Amount Sent:</strong> ₹{receipt.amount}</p>
                        <p><strong>To Account:</strong> {receipt.toAccount}</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 text-sm">
                        <span className="font-bold mr-2">Error:</span> {message}
                    </div>
                )}

                <form onSubmit={handleTransfer} className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200" autoComplete="off">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">To Account (Beneficiary Email or ID)</label>
                        <input
                            type="text"
                            required
                            autoComplete="off"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1d70b8] focus:border-[#1d70b8]"
                            value={toAccountEmail}
                            onChange={(e) => setToAccountEmail(e.target.value)}
                            placeholder="e.g. user@gmail.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Amount (INR)</label>
                        <input
                            type="number"
                            min="1"
                            required
                            autoComplete="off"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1d70b8] focus:border-[#1d70b8]"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="₹ 0.00"
                        />
                    </div>

                    <div className="pt-4 border-t border-gray-300">
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                            Profile Password <span className="text-xs font-normal text-gray-500">(Required for transaction authorization)</span>
                        </label>
                        <input
                            type="password"
                            required
                            autoComplete="new-password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1d70b8] focus:border-[#1d70b8]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full bg-[#1d70b8] text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition disabled:opacity-70 mt-4 flex items-center justify-center"
                    >
                        {status === 'loading' ? 'Processing...' : 'Securely Transfer Funds'}
                    </button>
                </form>
            </div>
        </div>
    );
}
