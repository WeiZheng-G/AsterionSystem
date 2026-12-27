import { useState } from "react";
import { useNavigate } from "react-router";
import sendRequest from "../utility/HTTPhandler";
import "../App.css";

interface LoginResponse {
    message: string;
    userId: number;
    username: string;
}

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleLogin(): Promise<void> {
        const result = await sendRequest<LoginResponse>({
            url: "http://localhost:8080/api/auth",
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                username,
                password
            }
        });

        if (result.success == true && result.data?.message == "OK") {
            navigate("/dashboard", { state: { username: username , userId: result.data.userId}});
        } else {
            alert("Failed. User or Password unmatching.")
        }
    }

    return (
        <div className="container">
            <div className="login-box">
                <h2 className="title">Asterion</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>Login</button>
                <button onClick={() => navigate("/signup")}>Sign up</button>
            </div>
        </div>
    );
}