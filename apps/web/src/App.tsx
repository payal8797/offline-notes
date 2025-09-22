import { Outlet } from "react-router-dom";
import Topbar from "./components/Topbar";
// import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <div className="app">
      <Topbar />
      <div className="app-body">
        {/* <Sidebar /> */}
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
