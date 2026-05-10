import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Login() {
    
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/auth/login/",
                formData
            );

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            alert("Login successful");

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert("Invalid email or password");
        }
    };

    return (
        <div>
            <h1>SkillSync Login</h1>

            <form onSubmit={handleLogin}>

                <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} />

                <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} />

                <br/> <br/>

                <button type="submit">Login</button>
            </form>

            <br/>

            <Link to="/signup">Don't have an account? Signup</Link>

        </div>
    );
}

export default Login;
