/*
 * components/ApplicationCard.tsx
 */
import React from 'react';
import type {Application} from '../types';
import { useNavigate } from 'react-router-dom';

interface Props {
    app: Application;
}

const ApplicationCard: React.FC<Props> = ({ app }) => {
    const navigate = useNavigate();
    return (
        <div
            className="bg-white shadow rounded p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate(`/applications/${app.id}`)}
        >
            <h2 className="text-lg font-semibold mb-2">{app.name}</h2>
            <p className="text-gray-600">
                Technologies: <span className="font-bold">{app.technologyCount}</span>
            </p>
        </div>
    );
};

export default ApplicationCard;