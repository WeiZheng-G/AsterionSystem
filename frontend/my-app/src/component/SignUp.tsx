import { useState } from "react";
import { useNavigate } from "react-router";
import sendRequest from "../utility/HTTPhandler";
import "../App.css";

interface SignUpResponse {
    status: number;
}

export default function SignUp() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleLogin(): Promise<void> {
        const result = await sendRequest<SignUpResponse>({
            url: "http://localhost:8080/api/signup",
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                username,
                password
            }
        });

        if (result.success == true && result.data?.status > 0) {
            alert("Successed. Welcome to Asterion!")
            navigate("/");
        } else {
            alert("Failed. User existed or unknown error.")
        }
    }

    return (
        <div className="container">
            <div className="login-box">
                <h2 className="title">Asterion</h2>

                <input
                    type="text"
                    placeholder="please enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>Sign up</button>
                <button onClick={() => navigate("/")}>Back</button>
            </div>
        </div>
    );
}