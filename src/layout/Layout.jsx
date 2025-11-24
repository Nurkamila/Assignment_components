import Header from './Header';
import Footer from './Footer';

function Layout({ children }) {
    const layoutStyle = {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
    };

    const mainStyle = {
        flex: 1,
        padding: '2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
    };

    return (
        <div style={layoutStyle}>
            <Header />
            <main style={mainStyle}>
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default Layout;