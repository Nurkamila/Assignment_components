function TodoList({ todos }) {
    if (todos.length === 0) {
        return (
            <p style={{
                textAlign: 'center',
                color: '#666',
                fontStyle: 'italic',
                padding: '20px'
            }}>
                No todos yet. Add some tasks!
            </p>
        );
    }

    const listStyle = {
        listStyle: 'none',
        padding: 0,
        margin: 0
    };

    const itemStyle = {
        padding: '10px 15px',
        margin: '5px 0',
        backgroundColor: '#f8f9fa',
        border: '1px solid #e9ecef',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center'
    };

    const bulletStyle = {
        width: '8px',
        height: '8px',
        backgroundColor: '#007bff',
        borderRadius: '50%',
        marginRight: '10px'
    };

    return (
        <ul style={listStyle}>
            {todos.map((todo, index) => (
                <li key={index} style={itemStyle}>
                    <div style={bulletStyle}></div>
                    {todo}
                </li>
            ))}
        </ul>
    );
}

export default TodoList;