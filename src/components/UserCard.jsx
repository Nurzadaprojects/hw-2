import React from 'react';
import './UserCard.css';

export const UserCard = ({ user }) => {
    const { name, age, city, active } = user;

    return (
        <div className={`user-card ${active ? 'active' : 'inactive'}`}>
            <h3>{name}</h3>
            <p>Age: {age}</p>
            <p>City: {city}</p>

            {active ? (
                <p className="status">Status: Active ✅</p>
            ) : (
                <p className="status">Status: Not active ❌</p>
            )}
        </div>
    );
};
