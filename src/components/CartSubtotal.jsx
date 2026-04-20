import styles from "./CartSubtotal.module.css"

const CartSubtotal = ({subtotal}) => {
     return <div className={`${styles["cart-subtotal"]} border-top mt-3`}>
          <div className="subtotal d-flex justify-content-between fs-5">
               <span>Subtotal :</span>
               <span>PKR: {subtotal}</span>
          </div>
          <div className="deliveryfee d-flex justify-content-between fs-5">
               <span>Delivery Fee :</span>
               <span>PKR:100</span>
          </div>
          <div className="total d-flex justify-content-between ">
               <h4>Total</h4>
               <h4>PKR: {subtotal + 100}</h4>
          </div>
          <div className="w-100">
               <button className={`${styles["checkout-btn"]} btn btn-warning w-100`}>Checkout</button>
          </div>
     </div>
}

export default CartSubtotal;