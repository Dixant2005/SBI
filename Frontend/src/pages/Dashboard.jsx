import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wallet, IndianRupee, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import api from '../api/api';

export default function Dashboard() {
    const { user } = useAuth();
    const [balance, setBalance] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [accountId, setAccountId] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (user && user.account) {
                    const res = await api.get(`/account/balance/${user.account}`);
                    setBalance(res.data.balance);
                }
                const txRes = await api.get('/transaction/history');
                setTransactions(txRes.data.transactions || []);
                setAccountId(txRes.data.accountId);
            } catch (e) {
                console.error("Failed to fetch dashboard data", e);
            }
        };
        fetchData();
    }, [user]);

    // Format date helper
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('en-IN', options);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}</h1>
                <p className="text-gray-500">Manage your finances safely and securely.</p>
            </div>

            {/* Top Cards Section */}
            <div className="mb-8">
                {/* Quick Balance Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 flex items-center justify-between">
                    <div>
                        <div className="flex items-center text-gray-500 mb-2">
                            <Wallet className="w-5 h-5 mr-2" />
                            <h3 className="font-semibold">Available Balance</h3>
                        </div>
                        <div className="text-4xl font-bold text-[#1d70b8] flex items-center mt-2">
                            <IndianRupee className="w-8 h-8 mr-1" />
                            {balance !== null ? balance.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : '---'}
                        </div>
                    </div>
                    <Link to="/balance" className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-6 py-3 rounded-lg text-sm font-bold transition flex items-center">
                        View Details &rarr;
                    </Link>
                </div>
            </div>

            {/* Recent Transactions Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50 text-gray-700">
                    <h2 className="text-xl font-bold flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-[#1d70b8]" />
                        Recent Transactions
                    </h2>
                </div>

                {transactions.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        <p>No transactions found for this account.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Description</th>
                                    <th className="p-4 font-semibold">Ref No.</th>
                                    <th className="p-4 font-semibold text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((tx) => {
                                    const isCredit = tx.toAccount?._id === accountId;
                                    const amountColor = isCredit ? 'text-green-600' : 'text-gray-800';
                                    const amountSign = isCredit ? '+' : '-';
                                    const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;

                                    // Determine the description based on the other party
                                    let description = "Transaction";
                                    if (isCredit) {
                                        description = tx.fromAccount ? `Received from ${tx.fromAccount.user?.name || 'System'}` : "Funds Received";
                                    } else {
                                        description = tx.toAccount ? `Transfer to ${tx.toAccount.user?.name || 'Account'}` : "Funds Transferred";
                                    }

                                    return (
                                        <tr key={tx._id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                            <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                                                {formatDate(tx.createdAt)}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${isCredit ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-[#1d70b8]'}`}>
                                                        <Icon className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-800 text-sm">{description}</p>
                                                        <p className="text-xs text-gray-500 capitalize">{tx.status}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 text-xs font-mono text-gray-500">
                                                {tx.idempotencyKey.substr(0, 18)}...
                                            </td>
                                            <td className={`p-4 font-bold text-right whitespace-nowrap ${amountColor}`}>
                                                {amountSign} ₹{tx.amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
