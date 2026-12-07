import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiLayers,
  FiMap,
  FiMessageSquare,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { LeadStatusBadge, PlotStatusBadge } from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';

const MONTHLY_PIPELINE = [
  { month: 'Jul', enquiries: 18, siteVisits: 10, bookings: 3 },
  { month: 'Aug', enquiries: 24, siteVisits: 14, bookings: 4 },
  { month: 'Sep', enquiries: 21, siteVisits: 13, bookings: 4 },
  { month: 'Oct', enquiries: 32, siteVisits: 19, bookings: 6 },
  { month: 'Nov', enquiries: 38, siteVisits: 24, bookings: 7 },
  { month: 'Dec', enquiries: 44, siteVisits: 29, bookings: 9 },
];

export default function DashboardOverview() {
  useDocumentTitle('Admin Overview');
  const { currentUser, projects, plots, enquiries, stats } = useLandora();

  const isSalesExec = currentUser?.role === 'Sales Executive';

  const visibleEnquiries = useMemo(() => {
    if (!isSalesExec) return enquiries;
    return enquiries.filter((e) => e.assignedTo === currentUser.name);
  }, [enquiries, isSalesExec, currentUser]);

  const inventoryPieData = useMemo(
    () => [
      { name: 'Available', value: stats.availablePlots, color: '#16A34A' },
      { name: 'Booked', value: stats.bookedPlots, color: '#F97316' },
      { name: 'Sold', value: stats.soldPlots, color: '#DC2626' },
    ],
    [stats]
  );

  const projectBreakdownData = useMemo(() => {
    return projects.map((proj) => {
      const pPlots = plots.filter((pl) => pl.projectId === proj.id);
      return {
        name: proj.name.replace('Landora ', ''),
        Available: pPlots.filter((pl) => pl.status === 'Available').length,
        Booked: pPlots.filter((pl) => pl.status === 'Booked').length,
        Sold: pPlots.filter((pl) => pl.status === 'Sold').length,
      };
    });
  }, [projects, plots]);

  const totalInventoryValue = useMemo(
    () => plots.reduce((sum, p) => sum + (Number(p.price) || 0), 0),
    [plots]
  );

  const kpiCards = [
    {
      label: 'Total Projects',
      value: stats.totalProjects,
      sub: 'Active developments',
      icon: FiLayers,
      accent: 'text-[#1B4332] bg-[#E7F0EC]',
    },
    {
      label: 'Total Plots',
      value: stats.totalPlots,
      sub: `Portfolio ${formatCurrency(totalInventoryValue)}`,
      icon: FiMap,
      accent: 'text-[#1F2421] bg-[#F4EFE6]',
    },
    {
      label: 'Available Plots',
      value: stats.availablePlots,
      sub: 'Open for allotment',
      icon: FiCheckCircle,
      accent: 'text-emerald-700 bg-emerald-50',
    },
    {
      label: 'Booked Plots',
      value: stats.bookedPlots,
      sub: 'Token / paperwork active',
      icon: FiClock,
      accent: 'text-amber-700 bg-amber-50',
    },
    {
      label: 'Sold Plots',
      value: stats.soldPlots,
      sub: 'Deed registered',
      icon: FiCheckCircle,
      accent: 'text-rose-700 bg-rose-50',
    },
    {
      label: isSalesExec ? 'My Assigned Leads' : 'Total Enquiries',
      value: visibleEnquiries.length,
      sub: 'Active CRM pipeline',
      icon: FiMessageSquare,
      accent: 'text-sky-700 bg-sky-50',
    },
    {
      label: 'New Leads',
      value: visibleEnquiries.filter((e) => e.leadStatus === 'New').length,
      sub: 'Awaiting first call',
      icon: FiUsers,
      accent: 'text-indigo-700 bg-indigo-50',
    },
    {
      label: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      sub: `${stats.convertedLeads} converted deals`,
      icon: FiTrendingUp,
      accent: 'text-[#9F7D38] bg-[#EFE4C8]/60',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9F7D38]">
            {currentUser?.role} Workspace
          </span>
          <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#1F2421] mt-0.5">
            Welcome back, {currentUser?.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A524D] mt-1">
            {isSalesExec
              ? 'Showing your assigned leads alongside live plot availability across all developments.'
              : 'Real-time overview of plot inventory, master-planned townships, and CRM lead velocity.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/enquiries"
            className="px-4 py-2 rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-xs font-semibold text-[#1F2421] hover:border-[#1B4332]"
          >
            Open CRM Pipeline
          </Link>
          <Link
            to="/admin/plots"
            className="px-4 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326]"
          >
            Manage Plot Inventory
          </Link>
        </div>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white border border-[#E5E7EB] rounded-[10px] p-5 flex items-start justify-between gap-3"
            >
              <div>
                <span className="text-xs font-medium text-[#66706A]">{kpi.label}</span>
                <div className="text-2xl sm:text-3xl font-bold text-[#1F2421] mt-1 tabular-nums">
                  {kpi.value}
                </div>
                <span className="text-[11px] text-[#66706A] mt-1 block">{kpi.sub}</span>
              </div>
              <div
                className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${kpi.accent}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Enquiries & Site Visits Trend */}
        <div className="lg:col-span-8 bg-white border border-[#E5E7EB] rounded-[10px] p-5 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-sans text-base font-bold text-[#1F2421]">
                Enquiry &amp; Booking Velocity
              </h3>
              <p className="text-xs text-[#66706A]">
                Monthly inbound enquiries vs. site visits &amp; plot allotments
              </p>
            </div>
          </div>
          <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={MONTHLY_PIPELINE}
                margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#4A524D' }} />
                <YAxis tick={{ fontSize: 12, fill: '#4A524D' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  name="Enquiries"
                  stroke="#1B4332"
                  fill="#1B4332"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="siteVisits"
                  name="Site Visits"
                  stroke="#C5A059"
                  fill="#C5A059"
                  fillOpacity={0.22}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plot Status Distribution Pie */}
        <div className="lg:col-span-4 bg-white border border-[#E5E7EB] rounded-[10px] p-5 min-w-0">
          <h3 className="font-sans text-base font-bold text-[#1F2421]">
            Inventory Breakdown
          </h3>
          <p className="text-xs text-[#66706A] mb-2">
            Live plot allocation across {stats.totalPlots} parcels
          </p>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={inventoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {inventoryPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Plots by Project Stacked Bar */}
        <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-[10px] p-5 min-w-0">
          <h3 className="font-sans text-base font-bold text-[#1F2421]">
            Plot Status by Development
          </h3>
          <p className="text-xs text-[#66706A] mb-4">
            Available, Booked, and Sold parcels per township
          </p>
          <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={projectBreakdownData}
                margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#4A524D' }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={48}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#4A524D' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Available" stackId="a" fill="#16A34A" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Booked" stackId="a" fill="#F97316" />
                <Bar dataKey="Sold" stackId="a" fill="#DC2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Enquiries Table */}
        <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-[10px] p-5 min-w-0 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-sans text-base font-bold text-[#1F2421]">
                Recent Customer Enquiries
              </h3>
              <p className="text-xs text-[#66706A]">Latest inbound leads in CRM</p>
            </div>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:underline"
            >
              View All
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-[#66706A] uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 pr-3 font-semibold">Client</th>
                  <th className="py-2.5 px-3 font-semibold">Plot</th>
                  <th className="py-2.5 px-3 font-semibold">Date</th>
                  <th className="py-2.5 pl-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F2]">
                {visibleEnquiries.slice(0, 5).map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#FAF9F6]">
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#1F2421]">
                        {enq.customerName}
                      </div>
                      <div className="text-[11px] text-[#66706A]">{enq.assignedTo}</div>
                    </td>
                    <td className="py-3 px-3 font-mono font-semibold text-[#1B4332]">
                      {enq.interestedPlot}
                    </td>
                    <td className="py-3 px-3 text-[#4A524D] whitespace-nowrap">
                      {formatDate(enq.enquiryDate)}
                    </td>
                    <td className="py-3 pl-3">
                      <LeadStatusBadge status={enq.leadStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Available Plots Strip */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-sans text-base font-bold text-[#1F2421]">
            Recently Updated Plot Inventory
          </h3>
          <Link
            to="/admin/plots"
            className="text-xs font-semibold text-[#1B4332] hover:underline"
          >
            Manage All Plots
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-[#66706A] uppercase tracking-wider text-[10px]">
                <th className="py-2.5 pr-3">Plot #</th>
                <th className="py-2.5 px-3">Project</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Area</th>
                <th className="py-2.5 px-3">Price</th>
                <th className="py-2.5 pl-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F2]">
              {plots.slice(0, 5).map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3 pr-3 font-bold text-[#1F2421] tabular-nums">
                    {p.plotNumber}
                  </td>
                  <td className="py-3 px-3 text-[#4A524D]">{p.projectName}</td>
                  <td className="py-3 px-3 text-[#4A524D]">{p.category}</td>
                  <td className="py-3 px-3 tabular-nums">{p.area.toLocaleString('en-IN')} sq.ft</td>
                  <td className="py-3 px-3 font-semibold text-[#1B4332] tabular-nums">
                    {formatCurrency(p.price)}
                  </td>
                  <td className="py-3 pl-3">
                    <PlotStatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
