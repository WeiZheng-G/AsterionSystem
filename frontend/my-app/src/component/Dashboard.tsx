import { useLocation, Link, Outlet } from "react-router";

export default function Dashboard() {
    const location = useLocation();
    const username = location.state?.username;
    const userId = location.state?.userId;

    return (
        <div className="dashboard-container">

            <aside className="sidebar">

                <h2>DashBoard</h2>

                <nav>
                    <Link to="/dashboard/">
                        Home
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/resource-management" state={{userId}}>
                        Resource
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/assign-management">
                        Assignment
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/Record-management">
                        Record
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/project-system">
                        Project
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/user-management">
                        User Management
                    </Link>
                </nav>

                <nav>
                    <Link to="/">
                        Log out
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <p>Welcome! {username}</p>
                    <p>@ 2026 Asterion</p>
                </div>

            </aside>

            <main className="dashboard-body">
                <Outlet />
            </main>

        </div>
    );
}