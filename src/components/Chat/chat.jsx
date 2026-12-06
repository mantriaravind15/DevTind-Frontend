import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../Navbar/navbar";
import { io } from "socket.io-client";
import "./chat.css";

const Chat = () => {
    const { targetId } = useParams();

    useEffect(() => {
        const socketConnection = io("http://localhost:3000");

        socketConnection.emit("joinChat", { targetId });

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