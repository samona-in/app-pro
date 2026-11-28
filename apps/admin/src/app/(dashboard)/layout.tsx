import { AdminProvider } from '@/providers/admin-provider';
import { MobileNav, Sidebar } from '@/components/layout/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProvider>
      <div className="flex min-h-dvh flex-col md:h-dvh md:flex-row md:overflow-hidden">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col md:overflow-hidden">
          <MobileNav />
          <main className="min-w-0 flex-1 bg-gray-50 p-4 pb-8 sm:p-6 md:overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </AdminProvider>
  );
}
