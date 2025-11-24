function PrimaryButton({ label, type = "primary" }) {
    const baseStyle = {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        fontSize: '16px',
        cursor: 'pointer',
        margin: '5px',
        transition: 'all 0.3s ease'
    };

    const styles = {
        primary: {
            ...baseStyle,
            backgroundColor: '#007bff',
            color: 'white'
        },
        secondary: {
            ...baseStyle,
            backgroundColor: '#6c757d',
            color: 'white'
        },
        success: {
            ...baseStyle,
            backgroundColor: '#28a745',
            color: 'white'
        }
    };

    return (
        <button style={styles[type] || styles.primary}>
            {label}
        </button>
    );
}

export default PrimaryButton;