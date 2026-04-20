import styles from "./Navbar.module.css"

const Navbar = () => {
    return <header className={`${styles["bg"]} border-bottom`}>
    <nav className={`${styles["navbar"]}`}>
        <div >
            <img src="/quickbites.png" alt="" width={200} />
        </div>
    </nav>
    </header> 
 }

 export default Navbar;