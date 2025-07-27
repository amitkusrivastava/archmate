/*
 * pages/HomePage.tsx
 */
import React, { useEffect, useState } from 'react';
import type {Application} from '../types';
import ApplicationCard from '../components/ApplicationCard';

const HomePage: React.FC = () => {
    const [apps, setApps] = useState<Application[]>([]);

    useEffect(() => {
        fetch('/api/applications')
            .then(res => res.json())
            .then((data: Application[]) => setApps(data))
            .catch(err => console.error('Fetch applications failed', err));
    }, []);

    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.map(app => (
                <ApplicationCard key={app.id} app={app} />
            ))}
        </div>
    );
};

export default HomePage;