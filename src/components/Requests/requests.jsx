
import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import './request.css'

import Navbar from "../Navbar/navbar"

const Requests = () => {
    const [connections, setConnections] = useState([])

   const onClickAccept = async (id) => {
    try {
        const token = Cookies.get("jwt_token")

        const url = `https://jobbybackend-1.onrender.com/request/review/accepted/${id}`

        const options = {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

        const response = await fetch(url, options)

        const data = await response.text()
        console.log(data)

        if (!response.ok) {
            throw new Error(data)
        }

        setConnections((prev) =>
            prev.filter((connect) => connect._id !== id)
        )

    } catch (error) {
        console.log(error)
    }
}
    const onClickReject=()=>{}

    const getConnections = async () => {
        try {
            const token = Cookies.get("jwt_token")
            const connectionUrl = "https://jobbybackend-1.onrender.com/user/requests/received/"

            const options = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            const response = await fetch(connectionUrl, options)
            const data = await response.json()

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

        <div className="requests-container">
            <h1>Received Requests</h1>

            <ul className="requests-list">
                {connections.map((connect) => (
                    <li className="request-card" key={connect._id}>
                        <img
                            src={connect.profileUrl}
                            alt={connect.firstName}
                        />

                        <p>
                            {connect.firstName} {connect.lastName}
                        </p>

                        <div className="request-buttons">
                            <button
                                className="accept-btn"
                                onClick={() => onClickAccept(connect._id)}
                            >
                                Accept
                            </button>

                            <button
                                className="reject-btn"
                                onClick={() => onClickReject(connect._id)}
                            >
                                Reject
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {connections.length === 0 && (
                <p className="no-requests">
                    No pending requests!
                </p>
            )}
        </div>
    </div>
    )
}

export default Requests
