import Item from "./Item";

const ProductItems = ({productItems , searchItems, onBuy , searchText}) =>{


  const isSearching = searchText.length > 0;

  const noResults = isSearching && searchItems.length === 0;


    return <div className="product-items mt-3">
          <div className="row g-4">
            {noResults ? (
          /* SHOW ERROR MESSAGE */
          <div className="col-12 text-center mt-5">
            <h3 className="text-danger">No products found for "{searchText}"</h3>
            <p className="text-muted">Try searching for something else!</p>
          </div>
        ) : (
          /* SHOW THE LIST (Either search results or full list) */
          (isSearching ? searchItems : productItems).map((item) => (
            <Item key={item.id} item={item} onBuy={onBuy}></Item>
          ))
        )}
          </div>
        </div>
}

export default ProductItems;