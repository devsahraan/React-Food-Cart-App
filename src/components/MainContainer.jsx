import SearchField from "./SearchField";
import ProductItems from "./ProductItems";
import styles from "./MainContainer.module.css"
import CartEmpty from "./CartEmpty";
import CartSubtotal from "./CartSubtotal";
import CartItems from "./CartItems";
import { useEffect, useState } from "react";

const MainContainer = () => {

  let productItems = [
  { id: 1, name: "Biryani", desc: "Spicy and flavorful chicken biryani", price: 400, qty: 1 },
  { id: 2, name: "Pulao", desc: "Mild and aromatic rice with herbs", price: 350, qty: 1 },
  { id: 3, name: "Chicken Karahi", desc: "Traditional tomato-based curry", price: 800, qty: 1 },
  { id: 4, name: "Seekh Kabab", desc: "Grilled minced meat skewers", price: 450, qty: 1 },
  { id: 5, name: "Naan", desc: "Fresh oven-baked flatbread", price: 40, qty: 1 },
  { id: 6, name: "Raita", desc: "Cooling yogurt dip with mint", price: 50, qty: 1 },
  { id: 7, name: "Salad", desc: "Fresh cucumber, tomato, and onion", price: 60, qty: 1 },
  { id: 8, name: "Garlic Naan", desc: "Naan topped with butter and garlic", price: 80, qty: 1 },
  { id: 9, name: "Mutton Korma", desc: "Rich and creamy mutton gravy", price: 1200, qty: 1 },
  { id: 10, name: "Nihari", desc: "Slow-cooked beef stew", price: 900, qty: 1 },
  { id: 11, name: "Chicken Tikka", desc: "Juicy grilled chicken pieces", price: 300, qty: 1 },
  { id: 12, name: "Dal Makhani", desc: "Creamy slow-cooked lentils", price: 250, qty: 1 },
  { id: 13, name: "Fish Tikka", desc: "Marinated fish grilled over coal", price: 1100, qty: 1 },
  { id: 14, name: "Paneer Reshmi", desc: "Soft cottage cheese in mild gravy", price: 500, qty: 1 },
  { id: 15, name: "Gulab Jamun", desc: "Sweet syrup-soaked dough balls", price: 120, qty: 1 },
  { id: 16, name: "Kulfi", desc: "Traditional dense ice cream", price: 150, qty: 1 },
  { id: 17, name: "Lassi", desc: "Refreshing sweet yogurt drink", price: 200, qty: 1 },
  { id: 18, name: "Chai", desc: "Strong milk tea with cardamom", price: 100, qty: 1 },
  { id: 19, name: "Haleem", desc: "Stew of wheat, barley, and meat", price: 350, qty: 1 },
  { id: 20, name: "Cold Drink", desc: "Chilled carbonated beverage", price: 120, qty: 1 }
];
  let [cartItems , setCartItems] = useState([]);
  let [subTotal , setSubToal] = useState(0);
  let [searchItems , setSearchItems] = useState([]);
  let [searchText , setSearchText] = useState("");

  let handleBuyButtonClicked = (product) => {
      console.log(product);
      const isItemInCart = cartItems.some((item)=>item.id === product.id);

      if(isItemInCart){
        alert(`${product.name} is already in your cart!`);
        return;
      }

      let newCartItems = [...cartItems , product];
      setCartItems(newCartItems);
  }

  let handleRemoveButtonClicked = (product) => {
    console.log(product);

    const updatedCart = cartItems.filter((item) => item.id !== product.id);
    setCartItems(updatedCart);
  }

  let handleQuantityClick = (event,item) => {
      
    const newValue = parseInt(event.target.value) || 1;

    const updatedCart = cartItems.map((cartitem) => {
      if(cartitem.id === item.id){
        return {...cartitem,qty : newValue};
      } else {
        return cartitem;
      }
    });

    setCartItems(updatedCart);
  }

  let handleSearchItem = (event)=>{
    let value = event.target.value;
    setSearchText(value);

    if(value === ""){
      setSearchItems([]);
      return;
    } 

    const filtered = productItems.filter((item) => {
      return item.name.toLowerCase().includes(value.toLowerCase());
    })

    setSearchItems(filtered);

  }

  useEffect(()=>{
    const total = cartItems.reduce((accumulator, currentItem) => {
    return accumulator + (currentItem.price * currentItem.qty);
  }, 0);
      

  setSubToal(total);


  },[cartItems])

  



    return <div className="row g-4"> 
    <div className="col-xxl-9 col-lg-6">
      <div className=" p-4 rounded  h-100">
        <SearchField handleSearch = {handleSearchItem}></SearchField>
        <ProductItems productItems={productItems} searchItems={searchItems} onBuy={handleBuyButtonClicked} searchText={searchText}></ProductItems>
      </div>
    </div>
    
    <div className="col-xxl-3 col-lg-6">
      <div className={`pt-4 rounded sticky-top`}>
          <div className={`${styles["checkout-container"]} bg-white p-4  rounded border `}>
            <h2 className="fw-bold">Your Order</h2>
            {/* <CartEmpty></CartEmpty> */}
            <CartItems cartItems = {cartItems} handleQuantity={handleQuantityClick} removeItem={handleRemoveButtonClicked}></CartItems>
            <CartSubtotal subtotal={subTotal}></CartSubtotal>
          </div>
      </div>
    </div>
  </div>
}

export default MainContainer;