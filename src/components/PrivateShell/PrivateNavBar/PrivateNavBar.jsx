import styles from './PrivateNavBar.module.css';

function PrivateNavBar(props) {
    return (
        <>
            <div className={styles.navBar}>
                <h1 className={styles.h1}>Jamming</h1>
                <ul className={styles.ul}>
                    <li onClick={props.onDashboard}>Dashboard</li>
                    <li onClick={props.onPlaylist}>Playlist</li>
                    <li onClick={props.onSearch}>Search</li>
                    <li onClick={props.onLogout}>Logout</li>
                </ul>
            </div>
        </>
    )
}

export default PrivateNavBar;