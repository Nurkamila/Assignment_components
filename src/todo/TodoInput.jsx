import { useState } from 'react';

function TodoInput({ onAddTodo }) {
    const [inputText, setInputText] = useState('');

    const handleAdd = () => {
        onAddTodo(inputText);
        setInputText('');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    };

    const containerStyle = {
        display: 'flex',
        gap: '10px',
        marginBottom: '20px'
    };

    const inputStyle = {
        flex: 1,
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: '16px'
    };

    const buttonStyle = {
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px'
    };

    return (
        <div style={containerStyle}>
            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter a new todo..."
                style={inputStyle}
            />
            <button
                onClick={handleAdd}
                disabled={!inputText.trim()}
                style={{
                    ...buttonStyle,
                    opacity: inputText.trim() ? 1 : 0.6
                }}
            >
                Add
            </button>
        </div>
    );
}

export default TodoInput;