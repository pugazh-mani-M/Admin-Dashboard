import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { MdPerson, MdNotifications, MdSecurity, MdPalette, MdSave } from 'react-icons/md';

const tabs = [
  { id: 'profile', label: 'Profile', icon: MdPerson },
  { id: 'notifications', label: 'Notifications', icon: MdNotifications },
  { id: 'security', label: 'Security', icon: MdSecurity },
  { id: 'theme', label: 'Appearance', icon: MdPalette },
];

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)} className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );
}

function Field({ label, type = 'text', defaultValue = '', placeholder = '' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>
      <input type={type} defaultValue={defaultValue} placeholder={placeholder}
        className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 dark:text-gray-200" />
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const { dark, toggle } = useTheme();
  const [notifs, setNotifs] = useState({ email: true, push: true, sms: false, weekly: true, security: true });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your account preferences.</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab nav */}
        <div className="lg:w-52 flex-shrink-0">
          <div className="card p-2 space-y-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === id ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}>
                <Icon className="text-lg" /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex-1 card">
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">Profile Settings</h3>
              <div className="flex items-center gap-4">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="avatar" className="w-16 h-16 rounded-2xl bg-primary/10" />
                <div>
                  <button className="btn-primary text-xs">Change Photo</button>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First Name" defaultValue="Admin" />
                <Field label="Last Name" defaultValue="User" />
                <Field label="Email" type="email" defaultValue="admin@dashify.com" />
                <Field label="Phone" defaultValue="+1 (555) 000-0000" />
                <Field label="Company" defaultValue="Dashify Inc." />
                <Field label="Role" defaultValue="Administrator" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Bio</label>
                <textarea rows={3} defaultValue="Full-stack developer and dashboard enthusiast."
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 dark:text-gray-200 resize-none" />
              </div>
              <button className="btn-primary flex items-center gap-2"><MdSave /> Save Changes</button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">Notification Preferences</h3>
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                { key: 'sms', label: 'SMS Alerts', desc: 'Text message alerts' },
                { key: 'weekly', label: 'Weekly Digest', desc: 'Weekly performance summary' },
                { key: 'security', label: 'Security Alerts', desc: 'Login and security events' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                  <Toggle checked={notifs[key]} onChange={v => setNotifs(n => ({ ...n, [key]: v }))} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">Security Settings</h3>
              <div className="space-y-4">
                <Field label="Current Password" type="password" placeholder="••••••••" />
                <Field label="New Password" type="password" placeholder="••••••••" />
                <Field label="Confirm Password" type="password" placeholder="••••••••" />
              </div>
              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                <p className="text-sm font-medium text-amber-700 dark:text-amber-400">Two-Factor Authentication</p>
                <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">Add an extra layer of security to your account.</p>
                <button className="mt-3 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-medium rounded-lg transition-colors">Enable 2FA</button>
              </div>
              <button className="btn-primary flex items-center gap-2"><MdSave /> Update Password</button>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">Appearance</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">Dark Mode</p>
                  <p className="text-xs text-gray-500 mt-0.5">Switch between light and dark theme</p>
                </div>
                <Toggle checked={dark} onChange={toggle} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Accent Color</p>
                <div className="flex gap-3">
                  {['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'].map(c => (
                    <button key={c} className="w-8 h-8 rounded-full ring-2 ring-offset-2 ring-transparent hover:ring-gray-400 transition-all" style={{ background: c }} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Layout Density</p>
                <div className="flex gap-2">
                  {['Compact', 'Default', 'Comfortable'].map(d => (
                    <button key={d} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${d === 'Default' ? 'bg-primary text-white border-primary' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary'}`}>{d}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
