import React from 'react';
import { UserCard } from './UserCard';

export const UserList = () => {
    const users = [
        { name: 'Нурзада', age: 36, city: 'Бишкек', active: true },
        { name: 'Алексей', age: 28, city: 'Москва', active: false },
        { name: 'Айгуль', age: 31, city: 'Алматы', active: true },
    ];

    return (
        <div className="user-list">
            {users.map((user, index) => (
                <UserCard key={index} user={user} />
            ))}
        </div>
    );
};
