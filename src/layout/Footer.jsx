function Footer() {
    const footerStyle = {
        backgroundColor: '#34495e',
        color: 'white',
        padding: '1rem',
        textAlign: 'center',
        marginTop: '2rem',
        borderTop: '3px solid #3498db'
    };

    return (
        <footer style={footerStyle}>
            <p>&copy; 2024 Engineering College. All rights reserved.</p>
        </footer>
    );
}

export default Footer;