
import { useState } from "react";
import Navbar from "../Navbar/navbar";
import Cookies from "js-cookie";
import "./subscription.css";

const Subscription = () => {
    const [message, setMessage] = useState("");

    const handleBuyClick = async (type) => {
        try {
            const token = Cookies.get("jwt_token");

            const url = "https://jobbybackend-1.onrender.com/payment/create";

            const opt = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    membershipType: type
                })
            };

            const response = await fetch(url, opt);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Order creation failed");
            }

            const { amount, currency, notes, orderId, keyId } = data;

            const options = {
                key: keyId,
                amount,
                currency,
                name: "Dev Tinder",
                description: "Connect to other developers",
                order_id: orderId,

                prefill: {
                    name: notes.firstName + " " + notes.lastName,
                    email: notes.emailId,
                    contact: "9999999999"
                },

                theme: {
                    color: "#F37254"
                },

                // Payment success callback
                handler: async (paymentResponse) => {
                    try {
                        setMessage("Payment received. Verifying...");

                        const verifyResponse = await fetch(
                            "https://jobbybackend-1.onrender.com/payment/webhook",
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                    Authorization: `Bearer ${token}`
                                },
                                body: JSON.stringify({
                                    razorpay_order_id:
                                        paymentResponse.razorpay_order_id,

                                    razorpay_payment_id:
                                        paymentResponse.razorpay_payment_id,

                                    razorpay_signature:
                                        paymentResponse.razorpay_signature
                                })
                            }
                        );

                        const verifyData = await verifyResponse.json();

                        if (!verifyResponse.ok) {
                            throw new Error(
                                verifyData.message || "Verification failed"
                            );
                        }

                        setMessage(
                            "Payment successful! Your " +
                            verifyData.memberShipType +
                            " membership is activated."
                        );

                    } catch (error) {
                        setMessage(error.message);
                    }
                }
            };

            const rzp = new window.Razorpay(options);

            rzp.on("payment.failed", (response) => {
                setMessage(
                    response.error.description || "Payment failed"
                );
            });

            rzp.open();

        } catch (error) {
            setMessage(error.message);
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

                {message && (
                    <p className="payment-status">{message}</p>
                )}

            </div>
        </>
    );
};

export default Subscription;
