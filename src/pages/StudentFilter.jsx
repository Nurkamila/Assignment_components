import { useState } from 'react';
import StudentCard from './StudentCard';

function StudentFilter({ students }) {
    const [showOnlyGroup, setShowOnlyGroup] = useState('all');

    // Get unique groups from students
    const groups = ['all', ...new Set(students.map(student => student.group))];

    // Filter students based on selected group
    const filteredStudents = showOnlyGroup === 'all'
        ? students
        : students.filter(student => student.group === showOnlyGroup);

    const containerStyle = {
        border: '2px solid #e0e0e0',
        borderRadius: '10px',
        padding: '20px',
        margin: '20px 0',
        backgroundColor: '#fff'
    };

    const headerStyle = {
        color: '#333',
        marginBottom: '20px',
        textAlign: 'center'
    };

    const buttonContainerStyle = {
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '20px'
    };

    const buttonStyle = (group) => ({
        backgroundColor: showOnlyGroup === group ? '#007bff' : '#6c757d',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        transition: 'all 0.3s ease'
    });

    const counterStyle = {
        textAlign: 'center',
        color: '#666',
        marginBottom: '15px',
        fontStyle: 'italic'
    };

    return (
        <div style={containerStyle}>
            <h3 style={headerStyle}>Student Filter</h3>

            <div style={buttonContainerStyle}>
                {groups.map(group => (
                    <button
                        key={group}
                        onClick={() => setShowOnlyGroup(group)}
                        style={buttonStyle(group)}
                    >
                        {group === 'all' ? 'All Students' : group}
                    </button>
                ))}
            </div>

            <div style={counterStyle}>
                Showing {filteredStudents.length} of {students.length} students
                {showOnlyGroup !== 'all' && ` (Filtered by: ${showOnlyGroup})`}
            </div>

            <div>
                {filteredStudents.length === 0 ? (
                    <p style={{
                        textAlign: 'center',
                        color: '#666',
                        fontStyle: 'italic',
                        padding: '20px'
                    }}>
                        No students found in this group.
                    </p>
                ) : (
                    filteredStudents.map(student => (
                        <StudentCard
                            key={student.id}
                            name={student.name}
                            group={student.group}
                            track={student.track}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default StudentFilter;