import CartEmpty from "./CartEmpty";
import styles from "./CartItems.module.css"
import ItemCart from "./ItemCart";

const CartItems = ({cartItems , removeItem , handleQuantity}) => {

    return    <div className={`${styles["cartitem"]} `}>
            <div className="main-items d-flex flex-column gap-3 justify-content-start  w-100">
               
              {
                cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <ItemCart item={item} handleQuantity={handleQuantity} removeItem={removeItem}></ItemCart>
                ) )) : <CartEmpty></CartEmpty>
              }
            </div>
            
        </div>
}

export default CartItems;