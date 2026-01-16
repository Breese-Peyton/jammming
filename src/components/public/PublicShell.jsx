import { useState } from 'react';
import Home from '../public/home/Home.jsx';
import About from '../public/About/About.jsx';
import Login from '../public/Login/Login.jsx';
import HomeNavBar from '../public/HomeNavBar/HomeNavBar.jsx';

function PublicShell() {
    const [page, setPage] = useState('home');
    const pageHandler = {
        onHome: () => setPage('home'),
        onAbout: () => setPage('about'),
        onLogin: () => setPage('login'),
    };

    let content = <Home />;
    if (page === 'about') content = <About />;
    if (page === 'login') content = <Login />;

    return (
        <>
            <HomeNavBar {...pageHandler} />
            {content}
        </>
    );
}

export default PublicShell;