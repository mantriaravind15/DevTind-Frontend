import io from 'socket.io-client'

export const createSocketConnection=()=>{
    return io("https://jobbybackend-1.onrender.com")
}