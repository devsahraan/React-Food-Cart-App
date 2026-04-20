const ItemCart = ({item, removeItem , handleQuantity}) => {

    return   <div  className="col-xxl-12 ">
                <div className="border p-3 rounded  bg-light">
                  <div className="row g-4">
                    <div className="col-lg-3">
                      <div className="h-100 "> 
                        <img src="/biryani.jpg" width={70}className="rounded" alt="" />
                      </div>
                    </div>

                    <div className="col-lg-9 ">
                      <div className=" h-100 pt-2 px-2 d-flex flex-column gap-2">
                        <div className="actions-2  d-flex justify-content-between align-items-center">
                        <h4>{item.name}</h4>

                        <input type="number" className="form-control w-25 text-center" name="" min={1}  id="" defaultValue={item.qty} onChange={(event) => handleQuantity(event,item)} />
                        </div>
                        <div className="actions d-flex justify-content-between align-items-center">
                          <h6 className="mb-0">x{item.qty} - PKR {item.price}</h6>
                          <button className="btn btn-danger text-white" onClick={()=> removeItem(item)}>Remove</button>
                          
                        </div>
                      </div>
                    </div>
                  </div>                 
                </div>
              </div>
}

export default ItemCart;