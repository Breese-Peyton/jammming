import styles from "./Login.module.css";

function Login(props) {

    const handleLogin = (e) => {
        e.preventDefault();
        props.onLogin();
    }
    return (
        <>
            <div className={styles.loginContainer}>
                <h1>Login</h1>
                <form onSubmit={props.handleLogin}> 
                    <input type="text" placeholder="Username" />
                    <br />
                    <input type="password" placeholder="Password" />
                    <br />
                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}

export default Login;