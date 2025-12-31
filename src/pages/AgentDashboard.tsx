import DashboardLayout from "../components/layout/DashboardLayout";
import ConversationsTable from "../components/common/ConversationsTable";

function AgentDashboard() {
  return (
    <DashboardLayout title="Agent Dashboard">
      <ConversationsTable type={"agent"} />
    </DashboardLayout>
  );
}

export default AgentDashboard;
