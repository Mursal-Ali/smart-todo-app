import DashboardLayout from "../layouts/DashboardLayout";
import MainSection from "../components/layout/MainSection";

function Dashboard({ setEditTask, onOpen }) {
  return (
    <DashboardLayout>
      <MainSection setEditTask={setEditTask} onOpen={onOpen} />
    </DashboardLayout>
  );
}
export default Dashboard;
