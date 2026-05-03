import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ManufacturerDashboard } from '@/components/dashboards/ManufacturerDashboard';
import { StockholderDashboard } from '@/components/dashboards/StockholderDashboard';
import { DistributorDashboard } from '@/components/dashboards/DistributorDashboard';
import { CustomerDashboard } from '@/components/dashboards/CustomerDashboard';
import { AdminDashboard } from '@/components/dashboards/AdminDashboard';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (!profile) {
    redirect('/login');
  }

  const renderDashboard = () => {
    switch (profile.role) {
      case 'ADMIN':
        return <AdminDashboard profile={profile} />;
      case 'MANUFACTURER':
        return <ManufacturerDashboard profile={profile} />;
      case 'STOCKHOLDER':
        return <StockholderDashboard profile={profile} />;
      case 'DISTRIBUTOR':
        return <DistributorDashboard profile={profile} />;
      case 'CUSTOMER':
      default:
        return <CustomerDashboard profile={profile} />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {renderDashboard()}
    </div>
  );
}
