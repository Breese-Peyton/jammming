import { useState } from 'react';
import styles from './PrivateShell.module.css';
import PrivateNavBar from './PrivateNavBar/PrivateNavBar.jsx';
import Dashboard from './Dashboard/Dashboard.jsx';
import Playlist from './Playlist/Playlist.jsx';
import SearchBar from './SearchBar/SearchBar.jsx';

function PrivateShell(props) {

    const [Page, setPage] = useState('dashboard');

    const pageHandler = {
        onDashboard: () => setPage('dashboard'),
        onPlaylist: () => setPage('playlist'),
        onSearch: () => setPage('search'),
        onLogout: () => props.onLogout()
    };

    let content = <Dashboard />;
    if (Page === 'dashboard') {
        content = <Dashboard />;
    } else if (Page === 'playlist') {
        content = <Playlist />;
    } else if (Page === 'search') {
        content = <SearchBar />;
    }

    return (
        <>
            <PrivateNavBar {...pageHandler} />
            {content}
        </>
    )
}

export default PrivateShell;