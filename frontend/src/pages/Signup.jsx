import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Signup() {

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

    const handleSignup = async (e) => {

        e.preventDefault();

        try {
            await API.post(
                "/users/signup/",
                formData
            );

            alert("Signup successful");

            navigate("/");

        } catch (error) {
            console.error(error);

            alert("Signup failed");
        }
    };

    return (
        <div>
            <h1>SkillSync Signup</h1>

            <form onSubmit={handleSignup}>

                <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} />

                <br /><br />

                <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} />

                <br /><br />

                <button type="submit">Signup</button>

            </form>

            <br />

            <Link to="/">
            Already have account? Login
            </Link>

        </div>
    );
}

export default Signup;

// function Signup() {
//   return (
//     <h1>signup page working</h1>
//   );
// }

// export default Signup;