
import { useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import Navbar from "../Navbar/navbar";
import "./chat.css";
import { createSocketConnection } from "../../utills/server";



const Chat = () => {
    const [messagesList, setMessagesList] = useState([]);

    const [message, setMessages] = useState("");

    const socketRef = useRef(null);

    const { id: targetId } = useParams();

    const token = Cookies.get("jwt_token");
    const decodedToken = jwtDecode(token);

    const loggedInUserId = decodedToken._id;



    useEffect(() => {

            const getMessages=async()=>{
        const token=Cookies.get("jwt_token")
        const url=`https://jobbybackend-1.onrender.com/get/messages/${targetId}`
        const options={
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
        const result=await fetch(url,options)
        const data=await result.json()
        setMessagesList(data.messages)
        console.log(data)
        
    }
    getMessages()

        const socketConnection = createSocketConnection();
        
        

        socketRef.current = socketConnection;

        socketConnection.emit("joinChat", {
            targetId,
            loggedInUserId,
            firstName: decodedToken.firstName
        });

        socketConnection.on(
            "receivedMessage",
            ({senderId, message }) => {
                setMessagesList((prevState) => [
                    ...prevState,
                    { text: message,senderId }
                ]);

                console.log(message);
            }
        );

        return () => {
            socketConnection.disconnect();
            socketRef.current = null;
        };

    }, [targetId, loggedInUserId]);

    const sendMsgText = (event) => {
        setMessages(event.target.value);
    };

    const sendMessage = () => {
        if (!message.trim()) return;

        socketRef.current.emit("sendMessage", {
            targetId,
            loggedInUserId,
            message
        });

        setMessages("");
    };



    

    
return (
    <>
        <Navbar />

        <div className="chat-container">

            <div className="chat-header">
                <h1>Chat</h1>
            </div>

            <div className="chat-messages">
                <ul>
                    {messagesList.map((msg, index) => (
                        <li
                            key={msg._id || index}
                            className={
                                String(msg.senderId) === String(loggedInUserId)
                                    ? "sent"
                                    : "received"
                            }
                        >
                            <div className="message-bubble">
                                {msg.text}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="message-input-container">
                <input
                    type="text"
                    value={message}
                    onChange={sendMsgText}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            sendMessage();
                        }
                    }}
                    placeholder="Type a message..."
                />

                <button onClick={sendMessage}>
                    Send
                </button>
            </div>

        </div>
    </>
);

    
};

export default Chat;
