import { DashboardShell } from "@/components/layout/dashboard";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
  <DashboardShell>{children}</DashboardShell>
);

export default DashboardLayout;
