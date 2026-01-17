import { useState } from 'react';
import Home from './home/Home.jsx';
import About from './about/About.jsx';
import Login from './login/Login.jsx';
import PublicNavBar from './PublicNavBar/PublicNavBar.jsx';

function PublicShell(props) {

    const [page, setPage] = useState('home');
    const pageHandler = {
        onHome: () => setPage('home'),
        onAbout: () => setPage('about'),
        onLogin: () => setPage('login'),
    };

    let content = <Home />;
    if (page === 'about') content = <About />;
    if (page === 'login') content = <Login onLogin={props.onLogin} />;

    return (
        <>
            <PublicNavBar {...pageHandler} />
            {content}
        </>
    );
}

export default PublicShell;