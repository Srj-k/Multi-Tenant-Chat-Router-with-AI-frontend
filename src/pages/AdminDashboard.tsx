import DashboardLayout from "../components/layout/DashboardLayout";
import StatsCard from "../components/admin/StatsCard";
import ConversationsTable from "../components/common/ConversationsTable";
import TeamTable from "../components/admin/TeamTable";

function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Sales Chats" count={12} />
        <StatsCard title="Support Chats" count={8} />
        <StatsCard title="Billing Chats" count={4} />
        <StatsCard title="Total Chats" count={24} />
      </div>

      {/* Tables */}
      <ConversationsTable type={"admin"} />
      <TeamTable />
    </DashboardLayout>
  );
}

export default AdminDashboard;
