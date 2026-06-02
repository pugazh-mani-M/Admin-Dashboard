import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdMenu, MdSearch, MdNotifications, MdSunny, MdNightlight, MdPerson, MdLogout, MdSettings } from 'react-icons/md';
import { useTheme } from '../../context/ThemeContext';
import { activities } from '../../utils/mockData';

export default function Topbar({ setMobileOpen, title }) {
  const { dark, toggle } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(); const profileRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center gap-4">
      <button onClick={() => setMobileOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700 dark:hover:text-white">
        <MdMenu className="text-2xl" />
      </button>

      <h1 className="font-semibold text-gray-800 dark:text-white text-lg hidden sm:block">{title}</h1>

      {/* Search */}
      <div className="flex-1 max-w-xs ml-auto sm:ml-0">
        <div className="relative">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 dark:bg-white/5 border border-transparent dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Theme toggle */}
        <button onClick={toggle} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-colors">
          {dark ? <MdSunny className="text-xl text-amber-400" /> : <MdNightlight className="text-xl" />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button onClick={() => setNotifOpen(o => !o)} className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-colors">
            <MdNotifications className="text-xl" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-12 w-80 card shadow-xl z-50"
              >
                <p className="font-semibold text-sm mb-3">Notifications</p>
                {activities.map(a => (
                  <div key={a.id} className="flex gap-3 py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MdPerson className="text-primary text-sm" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800 dark:text-white">{a.user}</p>
                      <p className="text-xs text-gray-500">{a.action}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button onClick={() => setProfileOpen(o => !o)} className="flex items-center gap-2 p-1 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="avatar" className="w-8 h-8 rounded-full bg-primary/20" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:block">Admin</span>
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-12 w-48 card shadow-xl z-50"
              >
                {[
                  { icon: MdPerson, label: 'Profile' },
                  { icon: MdSettings, label: 'Settings' },
                  { icon: MdLogout, label: 'Logout' },
                ].map(({ icon: Icon, label }) => (
                  <button key={label} className="flex items-center gap-3 w-full px-2 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors">
                    <Icon className="text-base" /> {label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
