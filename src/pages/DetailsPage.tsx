/*
 * pages/DetailsPage.tsx
 */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type {ApplicationDetail, RadarCategory} from '../types';

const DetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [detail, setDetail] = useState<ApplicationDetail | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        fetch(`/api/applications/${id}`)
            .then(res => res.json())
            .then((data: ApplicationDetail) => setDetail(data))
            .catch(err => console.error('Fetch application detail failed', err));
    }, [id]);

    if (!detail) return <div className="p-6">Loading...</div>;

    const radar: RadarCategory = detail.radars[activeIndex];
    const data = radar.technologies.map(name => ({
        name,
        available: 1,
        used: radar.usedTechnologies.includes(name) ? 1 : 0,
    }));
    console.log(data)

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-4">{detail.name}</h1>

            {/* Dynamic Radar Tabs */}
            <div className="mb-4 flex flex-wrap gap-2">
                {detail.radars.map((r, idx) => (
                    <button
                        key={r.name}
                        className={`px-4 py-2 rounded ${idx === activeIndex ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                        onClick={() => setActiveIndex(idx)}
                    >
                        {r.name}
                    </button>
                ))}
            </div>

            {/* Technology Chips */}
            <div className="flex flex-wrap gap-2">
                {radar.technologies.map(name => {
                    const isUsed = radar.usedTechnologies.includes(name);
                    return (
                        <div
                            key={name}
                            className={`px-3 py-1 rounded-full border ${
                                isUsed ? 'border-blue-500 text-blue-600' : 'border-gray-300 text-gray-600'
                            } cursor-pointer`}
                            onClick={() => alert(`${isUsed ? 'Used:' : 'Not used:'} ${name}`)}
                        >
                            {name}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DetailsPage;