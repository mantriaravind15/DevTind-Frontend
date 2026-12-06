// import {useEffect} from "react"
// import Cookies from 'js-cookie'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/login/login"
import User from "./components/User/user"

import Connections from "./components/Connections/connections"
import Requests from "./components/Requests/requests"
import Signup from "./components/Signup/signup"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"
import Subscription from "./components/Subscription/subscription"
import Chat from "./components/Chat/chat"
import Home from "./components/Home/home"



const App = () => {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/profile" element={<ProtectedRoute><User/></ProtectedRoute>}/>
         <Route path="/chat/:id" element={<ProtectedRoute><Chat/></ProtectedRoute>}/>
        <Route path="/subscription" element={<ProtectedRoute><Subscription/></ProtectedRoute>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/feed" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path="/connections" element={<ProtectedRoute><Connections/></ProtectedRoute>}/>
        <Route path="/requests" element={<ProtectedRoute><Requests/></ProtectedRoute>}/>
      </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App