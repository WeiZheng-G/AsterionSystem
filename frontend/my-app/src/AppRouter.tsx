import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./component/Login";
import SignUp from "./component/SignUp";
import Dashboard from "./component/Dashboard";
import DashboardHome from "./component/DashboardHome";
import UserManagement from "./component/UserManagement";
import ResourceManagement from "./component/ResourceManagement";
import AssignManagement from "./component/AssignManagement";
import RecordManagement from "./component/RecordManagement";
import ProjectSystem from "./component/ProjectSystem";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="resource-management" element={<ResourceManagement />} />
          <Route path="assign-management" element={<AssignManagement />} />
          <Route path="record-management" element={<RecordManagement />} />
          <Route path="project-system" element={<ProjectSystem />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}