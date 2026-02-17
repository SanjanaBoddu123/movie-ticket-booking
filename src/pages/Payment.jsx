
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Landmark, ChevronRight, Lock } from 'lucide-react';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { movie, seats, total, date, time } = location.state || {};
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [processing, setProcessing] = useState(false);

    // Redirect if no booking data
    if (!location.state) {
        navigate('/');
        return null;
    }

    const handlePayment = (e) => {
        e.preventDefault();
        setProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setProcessing(false);
            navigate('/success', {
                state: {
                    movie,
                    seats,
                    total,
                    date,
                    time,
                    paymentMethod
                }
            });
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-8">Payment Details</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Payment Methods */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Lock className="w-5 h-5 text-primary" />
                            Select Payment Method
                        </h2>

                        <div className="space-y-4">
                            {/* Card Option */}
                            <label className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/10' : 'border-gray-700 hover:border-gray-500'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="card"
                                    checked={paymentMethod === 'card'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-5 h-5 text-primary focus:ring-primary bg-gray-700 border-gray-600"
                                />
                                <div className="flex items-center gap-3 flex-1">
                                    <CreditCard className="w-6 h-6 text-gray-400" />
                                    <span className="font-medium">Credit/Debit Card</span>
                                </div>
                            </label>

                            {/* UPI Option */}
                            <label className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-primary bg-primary/10' : 'border-gray-700 hover:border-gray-500'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="upi"
                                    checked={paymentMethod === 'upi'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-5 h-5 text-primary focus:ring-primary bg-gray-700 border-gray-600"
                                />
                                <div className="flex items-center gap-3 flex-1">
                                    <Wallet className="w-6 h-6 text-gray-400" />
                                    <span className="font-medium">UPI (GPay, PhonePe, Paytm)</span>
                                </div>
                            </label>

                            {/* Net Banking Option */}
                            <label className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'netbanking' ? 'border-primary bg-primary/10' : 'border-gray-700 hover:border-gray-500'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="netbanking"
                                    checked={paymentMethod === 'netbanking'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-5 h-5 text-primary focus:ring-primary bg-gray-700 border-gray-600"
                                />
                                <div className="flex items-center gap-3 flex-1">
                                    <Landmark className="w-6 h-6 text-gray-400" />
                                    <span className="font-medium">Net Banking</span>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Payment Form (Dynamic based on selection) */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        {paymentMethod === 'card' && (
                            <form onSubmit={handlePayment} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Card Number</label>
                                    <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">Expiry Date</label>
                                        <input required type="text" placeholder="MM/YY" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">CVV</label>
                                        <input required type="password" placeholder="123" maxLength="3" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Card Holder Name</label>
                                    <input required type="text" placeholder="John Doe" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
                                </div>
                                <button type="submit" disabled={processing} className="w-full bg-primary hover:bg-red-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors mt-4">
                                    {processing ? 'Processing...' : `Pay $${total}`}
                                </button>
                            </form>
                        )}

                        {paymentMethod === 'upi' && (
                            <form onSubmit={handlePayment} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">UPI ID</label>
                                    <input required type="text" placeholder="username@upi" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
                                </div>
                                <button type="submit" disabled={processing} className="w-full bg-primary hover:bg-red-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors mt-4">
                                    {processing ? 'Processing...' : `Pay $${total}`}
                                </button>
                            </form>
                        )}

                        {paymentMethod === 'netbanking' && (
                            <form onSubmit={handlePayment} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Select Bank</label>
                                    <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary appearance-none">
                                        <option>HDFC Bank</option>
                                        <option>SBI</option>
                                        <option>ICICI Bank</option>
                                        <option>Axis Bank</option>
                                    </select>
                                </div>
                                <button type="submit" disabled={processing} className="w-full bg-primary hover:bg-red-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors mt-4">
                                    {processing ? 'Processing...' : `Pay $${total}`}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="md:col-span-1">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-24">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Movie</span>
                                <span className="font-semibold text-right">{movie}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Date & Time</span>
                                <span className="font-semibold text-right">{date} | {time}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Seats</span>
                                <span className="font-semibold text-right text-primary">{seats?.join(', ')}</span>
                            </div>
                            <div className="border-t border-gray-700 pt-4 flex justify-between items-center">
                                <span className="text-gray-400 text-base">Total Amount</span>
                                <span className="text-2xl font-bold">${total}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
