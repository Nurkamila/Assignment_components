import { useState } from 'react';

function LivePreview() {
    const [text, setText] = useState('');

    const containerStyle = {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px 0',
        backgroundColor: '#fff'
    };

    const inputStyle = {
        padding: '8px 12px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: '16px',
        width: '300px',
        marginBottom: '10px'
    };

    const previewStyle = {
        padding: '10px',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px',
        border: '1px dashed #ccc',
        minHeight: '20px'
    };

    return (
        <div style={containerStyle}>
            <h3>Live Text Preview</h3>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something..."
                style={inputStyle}
            />
            <div style={previewStyle}>
                <strong>You typed:</strong> {text || "nothing yet..."}
            </div>
        </div>
    );
}

export default LivePreview;