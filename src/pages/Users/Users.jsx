import { motion } from 'framer-motion';
import UserTable from '../../components/UserTable/UserTable';
import { users } from '../../utils/mockData';
import { MdPersonAdd } from 'react-icons/md';

export default function Users() {
  const active = users.filter(u => u.status === 'Active').length;
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Users</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and monitor all user accounts.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <MdPersonAdd /> Add User
        </button>
      </motion.div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: users.length, color: 'text-primary' },
          { label: 'Active', value: active, color: 'text-emerald-500' },
          { label: 'Inactive', value: users.length - active, color: 'text-red-400' },
          { label: 'Admins', value: users.filter(u => u.role === 'Admin').length, color: 'text-violet-500' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card text-center">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <UserTable users={users} />
    </div>
  );
}
