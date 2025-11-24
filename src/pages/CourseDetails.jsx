import { useState } from 'react';

function CourseDetails() {
    const [showDetails, setShowDetails] = useState(false);

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    };

    const containerStyle = {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px 0',
        backgroundColor: '#f8f9fa'
    };

    const buttonStyle = {
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '10px'
    };

    return (
        <div style={containerStyle}>
            <h3>React Advanced Concepts</h3>
            <button style={buttonStyle} onClick={toggleDetails}>
                {showDetails ? 'Hide details' : 'Show details'}
            </button>

            {showDetails && (
                <div>
                    <p><strong>Course Duration:</strong> 8 weeks</p>
                    <p><strong>Instructor:</strong> Nurlan Shaidullaev</p>
                    <p><strong>Topics Covered:</strong> Hooks, Context API, Performance Optimization</p>
                    <p><strong>Prerequisites:</strong> Basic JavaScript and React fundamentals</p>
                </div>
            )}
        </div>
    );
}

export default CourseDetails;