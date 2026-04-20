import styles from "./CartEmpty.module.css"

const CartEmpty = ()=>{

    return <div className={`${styles["cartempty"]} `}>
        <div className="empty-logo">
            <img src="/empty.png" alt="" />
        </div>
        <div className="empty-text">
            <p>Your cart is empty.<br></br>Add some delicious items!</p>
        </div>
    </div>
}

export default CartEmpty;