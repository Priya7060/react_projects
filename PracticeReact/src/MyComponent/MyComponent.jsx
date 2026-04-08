import React,{useState} from "react";


function MyComponent(){

    const[name, setName] =useState("Guest");
    const[quantity,setQuantity]=useState(1);
    const[comment,setComment]=useState("");
    const[payment,setPayment]=useState("");
    const[shipping,setShipping]=useState("Delivery");




    function handleNameChange(event){
        setName(event.target.value);
    }

    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }

    function handleCommentChange(event){
        setComment(event.target.value);
    }

    function handlePaymentChange(event){
        setPayment(event.target.value);
    }
     
    function handleShippingChange(event){
    setShipping(event.target.value);
    }
     

    return( <div className="learnForm">
     
                 <input value={name} onChange={handleNameChange} ></input>
                 <p>Name:{name}</p>

                 <input type="number" min={1}   value={quantity} onChange={handleQuantityChange}/>
                 <p>Quantity:{quantity}</p>

                 <textarea value={comment} placeholder="give your feedback" onChange={handleCommentChange}/>
                 <p>Comment:{comment}</p>

                 <select value={payment} onChange={handlePaymentChange}>
                    <option value="">select a option</option>
                    <option value="Visa">Visa</option>
                    <option value="MasterCard">MasterCard</option>
                    <option value="GiftCard">GiftCard</option>
                 </select>
                 <p>Payment:{payment}</p>

                 <label >
                    <input type="radio" value="Pick Up" checked={shipping==="Pick Up"} onChange={handleShippingChange}/>
                    Pick Up</label>
                 <br />
                 <label >
                 <input type="radio" value="Delivery" checked={shipping==="Delivery"} onChange={handleShippingChange}/>
                  Delivery</label>

                  <p>Shpping:{shipping}</p>
      
            </div>);
}
export default MyComponent