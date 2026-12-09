
import { useState } from "react";
import Navbar from "../Navbar/navbar";
import Cookies from "js-cookie";
import "./subscription.css";

const Subscription = () => {
    const [loading, setLoading] = useState(false);

    const handleBuyClick = async (membershipType) => {
        try {
            const token=Cookies.get("jwt_token")
    const url="https://jobbybackend-1.onrender.com/payment/create"
    const options={
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            Authorization:`Bearer ${token}`
        },
        body:JSON.stringify({membershipType})
    }
    const res=await fetch(url,options)
    const result=await res.json()
   
    const {amount,currency,orderId,keyId}=result.data
   console.log(result)

const op = {
    key: keyId,
    amount: amount,
    currency: currency,

    order_id: orderId,

    name: "DevTinder",
    description: "Connect Developers",

    handler: async function (paymentResponse) {

        console.log("Payment Response:", paymentResponse);
    }
};
    const rzy=new window.Razorpay(op)
    rzy.open()

        } catch (error) {
            console.error("Payment error:", error);
            alert(error.message);

        } finally {
            setLoading(false);
        }
    };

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

                    <button
                        disabled={loading}
                        onClick={() => handleBuyClick("silver")}
                    >
                        {loading ? "Processing..." : "Buy Silver"}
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

                    <button
                        disabled={loading}
                        onClick={() => handleBuyClick("gold")}
                    >
                        {loading ? "Processing..." : "Buy Gold"}
                    </button>
                </div>

            </div>
        </>
    );
};

export default Subscription;
