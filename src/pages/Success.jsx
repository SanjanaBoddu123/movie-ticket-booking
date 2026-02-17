
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Success = () => {
    const location = useLocation();
    const { movie, seats, total, date, time } = location.state || {}; // Handle direct access

    if (!location.state) {
        return (
            <div className="text-center py-20">
                <p className="text-xl text-gray-400">No booking details found.</p>
                <Link to="/" className="text-primary hover:underline mt-4 block">Return Home</Link>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto py-12 px-4">
            <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700 text-center">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-400 mb-8">Your tickets have been successfully booked.</p>

                <div className="bg-gray-900 rounded-xl p-6 text-left space-y-4 mb-8">
                    <div className="flex justify-between border-b border-gray-800 pb-4">
                        <span className="text-gray-400">Movie</span>
                        <span className="font-bold text-lg">{movie}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-4">
                        <span className="text-gray-400">Date</span>
                        <span>{date} at {time}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-4">
                        <span className="text-gray-400">Seats</span>
                        <span className="font-mono text-primary">{seats.join(', ')}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-4">
                        <span className="text-gray-400">Total Paid</span>
                        <span className="text-2xl font-bold">${total}</span>
                    </div>
                    <div className="flex justify-between pt-2">
                        <span className="text-gray-400">Payment Method</span>
                        <span className="capitalize">{location.state?.paymentMethod || 'Card'}</span>
                    </div>          </div>
            </div>

            <div className="flex gap-4 justify-center">
                <button className="px-6 py-2 border border-gray-600 rounded-full hover:bg-gray-700 transition-colors">
                    Download Ticket
                </button>
                <Link to="/" className="px-6 py-2 bg-primary hover:bg-red-700 text-white rounded-full transition-colors">
                    Back to Home
                </Link>
            </div>
        </div>

    );
};

export default Success;
