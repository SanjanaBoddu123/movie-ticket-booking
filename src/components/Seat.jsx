
import React, { useState } from 'react';


const Seat = ({ status, onSelect, isSelected, label }) => {
    const baseClasses = "w-8 h-8 rounded-t-lg text-[10px] flex items-center justify-center transition-colors cursor-pointer select-none";

    let statusClasses = "";
    if (status === 'occupied') {
        statusClasses = "bg-gray-700 text-gray-500 cursor-not-allowed";
    } else if (isSelected) {
        statusClasses = "bg-primary text-white shadow-lg shadow-primary/50";
    } else {
        statusClasses = "bg-gray-600 hover:bg-gray-500 text-transparent hover:text-white";
    }

    return (
        <div
            onClick={() => status !== 'occupied' && onSelect()}
            className={`${baseClasses} ${statusClasses}`}
        >
            {label}
        </div>
    );
};

export default Seat;
