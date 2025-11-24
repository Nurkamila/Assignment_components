function Header() {
    const headerStyle = {
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '1rem',
        textAlign: 'center',
        borderBottom: '3px solid #3498db'
    };

    return (
        <header style={headerStyle}>
            <h1>Engineering College Portal</h1>
        </header>
    );
}

export default Header;