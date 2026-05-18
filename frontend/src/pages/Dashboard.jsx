import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <div>

            <h1>SkillSync Dashboard</h1>
            <Link to="/profile">
            Go to Profile
            </Link>

        </div>
    );
}

export default Dashboard;
