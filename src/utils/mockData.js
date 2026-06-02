export const revenueData = [
  { month: 'Jan', revenue: 42000, sales: 3200, users: 1200 },
  { month: 'Feb', revenue: 53000, sales: 4100, users: 1800 },
  { month: 'Mar', revenue: 48000, sales: 3800, users: 2100 },
  { month: 'Apr', revenue: 61000, sales: 5200, users: 2400 },
  { month: 'May', revenue: 55000, sales: 4700, users: 2900 },
  { month: 'Jun', revenue: 67000, sales: 5900, users: 3300 },
  { month: 'Jul', revenue: 72000, sales: 6200, users: 3800 },
  { month: 'Aug', revenue: 69000, sales: 5800, users: 4100 },
  { month: 'Sep', revenue: 78000, sales: 6800, users: 4600 },
  { month: 'Oct', revenue: 85000, sales: 7200, users: 5100 },
  { month: 'Nov', revenue: 91000, sales: 7800, users: 5700 },
  { month: 'Dec', revenue: 98000, sales: 8400, users: 6200 },
];

export const trafficData = [
  { name: 'Organic', value: 4200, color: '#6366f1' },
  { name: 'Direct', value: 3100, color: '#8b5cf6' },
  { name: 'Social', value: 2400, color: '#06b6d4' },
  { name: 'Referral', value: 1800, color: '#10b981' },
];

export const users = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: ['Alice Johnson', 'Bob Smith', 'Carol White', 'David Brown', 'Eva Martinez',
    'Frank Lee', 'Grace Kim', 'Henry Wilson', 'Iris Chen', 'Jack Taylor'][i % 10],
  email: `user${i + 1}@example.com`,
  role: ['Admin', 'Editor', 'Viewer', 'Manager'][i % 4],
  status: i % 5 === 0 ? 'Inactive' : 'Active',
  joined: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 1}`,
}));

export const activities = [
  { id: 1, user: 'Alice Johnson', action: 'Created new report', time: '2 min ago', type: 'create' },
  { id: 2, user: 'Bob Smith', action: 'Updated user settings', time: '15 min ago', type: 'update' },
  { id: 3, user: 'Carol White', action: 'Deleted old records', time: '1 hr ago', type: 'delete' },
  { id: 4, user: 'David Brown', action: 'Exported analytics data', time: '2 hr ago', type: 'export' },
  { id: 5, user: 'Eva Martinez', action: 'Added new team member', time: '3 hr ago', type: 'create' },
];

export const kpis = [
  { label: 'Total Users', value: '24,521', change: '+12.5%', up: true, icon: 'users', color: 'indigo' },
  { label: 'Revenue', value: '$98,420', change: '+8.2%', up: true, icon: 'dollar', color: 'emerald' },
  { label: 'Sales', value: '8,400', change: '+5.1%', up: true, icon: 'chart', color: 'violet' },
  { label: 'Orders', value: '3,210', change: '-2.4%', up: false, icon: 'bag', color: 'cyan' },
  { label: 'Conversion', value: '3.6%', change: '+0.8%', up: true, icon: 'percent', color: 'amber' },
  { label: 'Satisfaction', value: '94%', change: '+1.2%', up: true, icon: 'star', color: 'rose' },
];
