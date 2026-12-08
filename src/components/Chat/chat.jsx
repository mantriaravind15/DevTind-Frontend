import { useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";
import Cookies from 'js-cookie'
import Navbar from "../Navbar/navbar";
import { io } from "socket.io-client";
import "./chat.css";

const Chat = () => {
    const  targetId  = useParams();

        const token = Cookies.get("jwt_token");

    const decodedToken = jwtDecode(token);

    const loggedInUserId = decodedToken._id;

    console.log("Logged In User ID:", loggedInUserId);
    console.log("Target User ID:", targetId.id);

    useEffect(() => {
        const socketConnection = io("https://jobbybackend-1.onrender.com/");

        socketConnection.emit("joinChat", { targetId,loggedInUserId });

        return () => {
            socketConnection.disconnect();
        };
    }, [targetId]);

    return (
        <>
            <Navbar />
            <div className="chat-container">
                <h1>Chat</h1>

                <div className="messages-container">
                    <div className="message received">
                        Hello! How are you?
                    </div>

                    <div className="message sent">
                        I'm good. How about you?
                    </div>
                </div>

                <div className="message-input-container">
                    <input type="text" placeholder="Type a message..." />
                    <button>Send</button>
                </div>
            </div>
        </>
    );
};

export default Chat;