
// import { useState } from "react";
import Navbar from "../Navbar/navbar";
import Cookies from "js-cookie";
import "./subscription.css";


const Subscription = () => {

    const handleBuyClick=async(type)=>{
        try {
            const token=Cookies.get("jwt_token")
            const url="https://jobbybackend-1.onrender.com/payment/create"
            const options={
                method:"POST",
                body:JSON.stringify({
                    membershipType:type
                }),
                headers:{
                    'Content-Type':'application/json',
                    Authorization:`Bearer ${token}`
                }
           
            }
                 const res=await fetch(url,options)
                const data=await res.json()
                console.log(data)
                const opt={
                    key:data.keyId,
                    currency:data.res.currency,
                    order_id:data.res.order_id,
                    prefill:{
                        name:data.res.notes.firstName+" "+data.res.notes.lastName,
                        email:data.res.notes.emailId
                    },
                    name:"Dev Tinder",
                    description:"Connecting to developers",
                    theme:{
                        color:"#F3754"
                    }

                }
                 const rzp= new window.Razorpay(opt)
                 rzp.open()
        } catch (error) {
            console.log(error)
        }
      
    }
    

    return (
        <>
            <Navbar />

            <div className="subscription-container">

                <div className="subscription-card silver">
                    <h1>Silver Membership</h1>
                    <ul>
                        <li>Chat with others</li>
                        <li>Unlimited connection requests</li>
                        <li>Premium profile badge</li>
                        <li>View profile visitors</li>
                    </ul>

                    <button onClick={() => handleBuyClick("silver")}>
                        Buy Silver
                    </button>
                </div>

                <div className="subscription-card gold">
                    <h1>Gold Membership</h1>
                    <ul>
                        <li>All Silver features</li>
                        <li>Advanced search filters</li>
                        <li>Featured profile</li>
                        <li>Read message status</li>
                        <li>Profile insights</li>
                    </ul>

                    <button onClick={() => handleBuyClick("gold")}>
                        Buy Gold
                    </button>
                </div>

               
            </div>
        </>
    );
};

export default Subscription;
