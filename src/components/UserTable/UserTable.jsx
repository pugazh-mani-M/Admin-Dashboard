import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdSearch, MdChevronLeft, MdChevronRight } from 'react-icons/md';

const PAGE_SIZE = 8;

const roleBadge = { Admin: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400', Editor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', Viewer: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400', Manager: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' };

export default function UserTable({ users }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h3 className="font-semibold text-gray-800 dark:text-white">All Users</h3>
        <div className="relative w-full sm:w-64">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search users..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 dark:bg-white/5 border border-transparent dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              {['User', 'Email', 'Role', 'Status', 'Joined'].map(h => (
                <th key={h} className="text-left py-3 px-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/3 transition-colors"
              >
                <td className="py-3 px-2">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-primary/10" />
                    <span className="font-medium text-gray-800 dark:text-white">{user.name}</span>
                  </div>
                </td>
                <td className="py-3 px-2 text-gray-500 dark:text-gray-400">{user.email}</td>
                <td className="py-3 px-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleBadge[user.role]}`}>{user.role}</span>
                </td>
                <td className="py-3 px-2">
                  <span className={`flex items-center gap-1.5 text-xs font-medium ${user.status === 'Active' ? 'text-emerald-500' : 'text-gray-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-2 text-gray-500 dark:text-gray-400">{user.joined}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs text-gray-500">Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
        <div className="flex items-center gap-1">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 disabled:opacity-40 transition-colors">
            <MdChevronLeft />
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const p = page <= 3 ? i + 1 : page + i - 2;
            if (p < 1 || p > totalPages) return null;
            return (
              <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${p === page ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400'}`}>{p}</button>
            );
          })}
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 disabled:opacity-40 transition-colors">
            <MdChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
