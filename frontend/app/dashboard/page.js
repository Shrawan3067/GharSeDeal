import DashboardContent from './DashboardContent';

export const metadata = {
  title: 'Dashboard',
  description: 'Manage your listings, view analytics, and track performance on Suwidh Nepal.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  return <DashboardContent />;
}
