import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex flex-col flex-1 ml-0 md:ml-64">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
export default DashboardLayout;
