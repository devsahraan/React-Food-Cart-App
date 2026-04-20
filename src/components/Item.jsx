const Item = ({item , onBuy}) => {

    return <div  className="col-xxl-4"> {/* Change to 6 for 2 per row */}
                <div className="border p-3 rounded  bg-light">
                  <div className="row g-4">
                    <div className="col-lg-3">
                      <div className="h-100 "> 
                        <img src="/biryani.jpg" width={70}className="rounded" alt="" />
                      </div>
                    </div>

                    <div className="col-lg-9 ">
                      <div className=" h-100 pt-2 px-2">
                        <h5>{item.name}</h5>
                        <p>{item.desc}</p>
                        <div className="actions d-flex justify-content-between align-items-center">
                          <h6 className="mb-0">PKR : {item.price}</h6>
                          <button className="btn btn-success text-white" onClick={()=> onBuy(item)}>Add To Cart</button>
                        </div>
                      </div>
                    </div>
                  </div>                 
                </div>
              </div>
}

export default Item;