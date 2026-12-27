import { useLocation, Link, Outlet } from "react-router";

export default function Dashboard() {
    const location = useLocation();
    const userId = location.state?.userId;

    return (
        <div className="dashboard-container">

            <aside className="sidebar">

                <h2>DashBoard</h2>

                <nav>
                    <Link to="/dashboard/" state={{userId}}>
                        Home
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/resource-management" state={{userId}}>
                        Resource
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/assign-management" state={{userId}}>
                        Assignment
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/Record-management" state={{userId}}>
                        Record
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/project-system" state={{userId}}>
                        Project
                    </Link>
                </nav>

                <nav>
                    <Link to="/dashboard/user-management" state={{userId}}>
                        User Management
                    </Link>
                </nav>

                <nav>
                    <Link to="/">
                        Log out
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <p>Welcome!</p>
                    <p>@ 2026 Asterion</p>
                </div>

            </aside>

            <main className="dashboard-body">
                <Outlet />
            </main>

        </div>
    );
}