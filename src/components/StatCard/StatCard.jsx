import { motion } from 'framer-motion';
import { MdPeople, MdAttachMoney, MdBarChart, MdShoppingBag, MdPercent, MdStar } from 'react-icons/md';
import { useCounter } from '../../hooks/useCounter';

const icons = { users: MdPeople, dollar: MdAttachMoney, chart: MdBarChart, bag: MdShoppingBag, percent: MdPercent, star: MdStar };
const colors = {
  indigo: 'from-indigo-500 to-indigo-600',
  emerald: 'from-emerald-500 to-emerald-600',
  violet: 'from-violet-500 to-violet-600',
  cyan: 'from-cyan-500 to-cyan-600',
  amber: 'from-amber-500 to-amber-600',
  rose: 'from-rose-500 to-rose-600',
};

function AnimatedValue({ value }) {
  const num = parseFloat(value.replace(/[^0-9.]/g, ''));
  const count = useCounter(num);
  const prefix = value.startsWith('$') ? '$' : '';
  const suffix = value.endsWith('%') ? '%' : value.includes(',') && !value.startsWith('$') ? '' : '';
  const formatted = num >= 1000
    ? prefix + count.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix
    : prefix + (Number.isInteger(num) ? count.toFixed(0) : count.toFixed(1)) + suffix;
  return <span>{formatted}</span>;
}

export default function StatCard({ label, value, change, up, icon, color, index = 0 }) {
  const Icon = icons[icon] || MdBarChart;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="card hover:shadow-md transition-shadow group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
            <AnimatedValue value={value} />
          </p>
          <span className={`inline-flex items-center gap-1 text-xs font-medium mt-2 ${up ? 'text-emerald-500' : 'text-red-500'}`}>
            {up ? '↑' : '↓'} {change} <span className="text-gray-400 font-normal">vs last month</span>
          </span>
        </div>
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
          <Icon className="text-white text-xl" />
        </div>
      </div>
    </motion.div>
  );
}
