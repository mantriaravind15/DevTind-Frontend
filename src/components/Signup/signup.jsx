
import { useState, } from "react"

import Cookies from 'js-cookie'
import "./signup.css";
import { Navigate } from "react-router-dom";

const Signup = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        emailId: "",
        password: "",
        age: "",
        about: "",
        gender: "male",
        photoUrl: "",
        phoneNumber: "",
        skills: ""
    });
    

    const [message, setMessage] = useState("");

    if (Cookies.get("jwt_token") !== undefined) {
        return <Navigate to="/feed" replace />
  }

    const onChangeInput = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const onSubmitForm = async (event) => {
        event.preventDefault();

        try {
            const userData = {
                ...formData,
                age: Number(formData.age),
                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
            };

            const response = await fetch(
                "https://jobbybackend-1.onrender.com/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result);
            }

            setMessage("Signup Successful!");

            setFormData({
                firstName: "",
                lastName: "",
                emailId: "",
                password: "",
                age: "",
                about: "",
                gender: "male",
                photoUrl: "",
                phoneNumber: "",
                skills: ""
            });

        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={onSubmitForm}>
                <h2>Create Account</h2>
                <p>Join DevTinder today</p>

                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="email"
                    name="emailId"
                    placeholder="Email Address"
                    value={formData.emailId}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="text"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    value={formData.phoneNumber}
                    onChange={onChangeInput}
                    required
                />

                <select
                    name="gender"
                    value={formData.gender}
                    onChange={onChangeInput}
                >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="others">Others</option>
                </select>

                <input
                    type="text"
                    name="photoUrl"
                    placeholder="Profile Photo URL"
                    value={formData.photoUrl}
                    onChange={onChangeInput}
                    required
                />

                <textarea
                    name="about"
                    placeholder="About yourself"
                    value={formData.about}
                    onChange={onChangeInput}
                    required
                />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills (React, Node.js, MongoDB)"
                    value={formData.skills}
                    onChange={onChangeInput}
                    required
                />

                <button type="submit">Sign Up</button>

                {message && <p>{message}</p>}
            </form>
        </div>
    );
};

export default Signup;
