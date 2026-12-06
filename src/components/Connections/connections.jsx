
import { useEffect, useState } from "react"
import './connections.css'
import Cookies from 'js-cookie'
import Navbar from "../Navbar/navbar"
import { Link } from "react-router-dom"

const Connections = () => {
    const [connections, setConnections] = useState([])

    const getConnections = async () => {
        try {
            const token = Cookies.get("jwt_token")
            const connectionUrl = "https://jobbybackend-1.onrender.com/user/connections/"

            const options = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            const response = await fetch(connectionUrl, options)
            const data = await response.json()
            console.log(data)

            setConnections(data)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getConnections()
    }, [])
console.log(connections)
    return (
        <div>
        <Navbar />

        <div className="connections-container">
            <h1>All Connections</h1>

            <ul className="connections-list">
                {connections.map((connect) => (
                    <li className="connection-card" key={connect._id}>
                        <div>
                            <img
                            src={connect.photoUrl}
                            alt={connect.firstName}
                        />

                        <p>
                            {connect.firstName} {connect.lastName}
                        </p>
                        </div>
                        <Link to={`/chat/${connect._id}`}>
                            <button>Chat</button>
                        </Link>
                    </li>
                ))}
            </ul>

            {connections.length === 0 && (
                <p className="no-connections">
                    No connections found!
                </p>
            )}
        </div>
    </div>
    )
}

export default Connections
