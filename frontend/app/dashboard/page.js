import DashboardContent from './DashboardContent';

export const metadata = {
  title: 'Dashboard',
  description: 'Manage your listings, view analytics, and track performance on Bengaluru, India.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  return <DashboardContent />;
}
