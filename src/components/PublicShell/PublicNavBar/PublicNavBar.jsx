import { useState } from "react";
import styles from "./PublicNavBar.module.css";

function PublicNavBar(props) {
    return (
        <>
            <div className={styles.div}>
                <nav className={styles.nav}>
                    <h1>Jammming</h1>
                    <ul className={styles.ul}>
                        <li className={styles.list} onClick={props.onHome}>Home</li>
                        <li className={styles.list} onClick={props.onAbout}>About</li>
                        <li className={styles.list} onClick={props.onLogin}>Login</li>
                    </ul>
                </nav>
            </div>
        </>
    );
}

export default PublicNavBar;