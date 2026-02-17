
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Seat from '../components/Seat';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Dummy seat data (Rows A-H, 10 seats per row)
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = 10;

    // Simulate some occupied seats
    const occupiedSeats = ['A3', 'A4', 'C5', 'C6', 'F1', 'F2'];

    const toggleSeat = (seatId) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const calculateTotal = () => {
        return selectedSeats.length * 12; // $12 per ticket
    };

    const handleBooking = () => {
        // Navigate to Payment page
        navigate('/payment', {
            state: {
                movie: "Dune: Part Two",
                seats: selectedSeats,
                total: calculateTotal(),
                date: "Mar 01, 2024",
                time: "19:00"
            }
        });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">Select Seats</h1>

            {/* Screen */}
            <div className="mb-12">
                <div className="w-full h-16 bg-gradient-to-t from-primary/20 to-transparent rounded-t-full border-t-4 border-primary/50 mx-auto blur-sm"></div>
                <p className="text-center text-gray-500 mt-2 text-sm uppercase tracking-widest">Screen</p>
            </div>

            {/* Seat Map */}
            <div className="flex justify-center mb-12 overflow-x-auto">
                <div className="grid gap-4">
                    {rows.map(row => (
                        <div key={row} className="flex gap-2 items-center">
                            <span className="w-6 text-gray-500 font-mono">{row}</span>
                            {Array.from({ length: seatsPerRow }).map((_, idx) => {
                                const seatId = `${row}${idx + 1}`;
                                const isOccupied = occupiedSeats.includes(seatId);
                                const isSelected = selectedSeats.includes(seatId);

                                return (
                                    <Seat
                                        key={seatId}
                                        label={seatId}
                                        status={isOccupied ? 'occupied' : 'available'}
                                        isSelected={isSelected}
                                        onSelect={() => toggleSeat(seatId)}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-8 mb-8 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gray-600"></div>
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-primary"></div>
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gray-700"></div>
                    <span>Occupied</span>
                </div>
            </div>

            {/* Summary for Booking */}
            <div className="bg-gray-800 p-6 rounded-lg flex justify-between items-center shadow-lg border border-gray-700">
                <div>
                    <p className="text-gray-400 mb-1">Selected Seats:</p>
                    <p className="text-xl font-mono text-white">
                        {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-gray-400 mb-1">Total Price:</p>
                    <p className="text-3xl font-bold text-primary">${calculateTotal()}</p>
                </div>
                <button
                    onClick={handleBooking}
                    disabled={selectedSeats.length === 0}
                    className="bg-primary hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors ml-6"
                >
                    Confirm Booking
                </button>
            </div>
        </div>
    );
};

export default Booking;
