import { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';

function TodoApp() {
    const [todos, setTodos] = useState([]);

    const addTodo = (text) => {
        if (text.trim() !== '') {
            setTodos([...todos, text]);
        }
    };

    const clearAll = () => {
        setTodos([]);
    };

    const containerStyle = {
        border: '2px solid #e0e0e0',
        borderRadius: '10px',
        padding: '20px',
        margin: '20px 0',
        backgroundColor: '#fff',
        maxWidth: '500px'
    };

    const headerStyle = {
        color: '#333',
        marginBottom: '20px',
        textAlign: 'center'
    };

    return (
        <div style={containerStyle}>
            <h2 style={headerStyle}>Simple Todo List</h2>
            <TodoInput onAddTodo={addTodo} />
            <TodoList todos={todos} />
            {todos.length > 0 && (
                <button
                    onClick={clearAll}
                    style={{
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginTop: '10px'
                    }}
                >
                    Clear All
                </button>
            )}
        </div>
    );
}

export default TodoApp;