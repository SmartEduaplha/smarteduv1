import React from 'react';
import { useParams } from 'react-router-dom';
import { useContent } from '../../../context/ContentContext';

const UnitDetails = () => {
    const { unitId } = useParams();
    const { units } = useContent();
    const unit = units.find(u => u.id === parseInt(unitId));

    if (!unit) return <div>Select a unit to view details.</div>;

    return (
        <div>
            <h1>Unit {unit.number}: {unit.title}</h1>
            <p>ID: {unit.id}</p>
            <p>Lessons: {unit.lessons.length}</p>
            {/* Logic for editing unit would go here */}
        </div>
    );
};

export default UnitDetails;
