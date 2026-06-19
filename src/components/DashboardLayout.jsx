import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/admission', label: 'Admissions', icon: 'person_add' },
  { path: '/profile', label: 'Student Profile', icon: 'account_circle' },
  { path: '/attendance', label: 'Attendance', icon: 'fingerprint' },
  { path: '/academics', label: 'Academics', icon: 'menu_book' },
  { path: '/fees', label: 'Fees', icon: 'payments' },
  { path: '/transport', label: 'Transport', icon: 'directions_bus' },
  { path: '/library', label: 'Library', icon: 'local_library' },
  { path: '/discipline', label: 'Discipline Log', icon: 'gavel' },
  { path: '/health', label: 'Health Records', icon: 'medical_services' },
  { path: '/reports', label: 'Reports & Analytics', icon: 'assessment' },
  { path: '/teacher', label: 'Teacher Portal', icon: 'history_edu' },
  { path: '/parent', label: 'Parent Portal', icon: 'family_restroom' },
  { path: '/exit', label: 'Student Exit', icon: 'logout' }
];

export default function DashboardLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-background text-on-surface">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar navigation */}
      <aside className={`fixed top-0 bottom-0 left-0 z-40 w-[260px] flex flex-col bg-inverse-surface shadow-lg transition-transform duration-300 transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-lg flex flex-col gap-xs">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container font-bold">school</span>
            </div>
            <div>
              <h1 className="font-title-sm text-title-sm text-surface-container-lowest font-bold">EduCore ERP</h1>
              <p className="text-[10px] text-secondary-fixed-dim tracking-wider uppercase font-semibold">Global International</p>
            </div>
          </div>
          <Link 
            to="/admission"
            onClick={() => setMobileOpen(false)}
            className="mt-lg w-full bg-primary-container text-on-primary-container py-2.5 rounded-lg font-label-caps text-label-caps hover:brightness-110 transition-all text-center block"
          >
            New Enrollment
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 mt-sm scrollbar-hide space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center px-4 py-3 mx-2 font-label-caps text-label-caps transition-all rounded-lg ${
                  isActive 
                    ? 'bg-primary-container text-on-primary-container shadow-md' 
                    : 'text-secondary-fixed-dim hover:bg-white/5 hover:text-surface-bright'
                }`}
              >
                <span className="material-symbols-outlined mr-4">{item.icon}</span> 
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-lg border-t border-white/10 flex flex-col gap-2">
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-secondary-fixed-dim hover:text-surface-bright transition-all font-label-caps text-label-caps text-left"
          >
            <span className="material-symbols-outlined mr-4">logout</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[260px] flex flex-col min-w-0">
        {/* Header navigation bar */}
        <header className="sticky top-0 z-20 h-16 w-full flex justify-between items-center px-md sm:px-lg bg-surface-container-lowest shadow-sm border-b border-outline-variant/20">
          <div className="flex items-center gap-md">
            {/* Mobile Hamburger Menu Toggle */}
            <button 
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-secondary hover:bg-surface-container-low rounded-lg transition-colors material-symbols-outlined"
            >
              menu
            </button>
            <h2 className="hidden sm:block font-headline-md text-headline-md text-primary font-bold">
              EduCore ERP
            </h2>
            <div className="relative w-48 sm:w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-body-sm font-body-sm outline-none" 
                placeholder="Search portal..." 
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-sm sm:gap-md">
            <button className="p-2 text-secondary hover:bg-surface-container-low rounded-full transition-colors material-symbols-outlined">notifications</button>
            <button className="p-2 text-secondary hover:bg-surface-container-low rounded-full transition-colors material-symbols-outlined">help</button>
            <div className="h-8 w-px bg-outline-variant mx-1 sm:mx-2"></div>
            
            {/* User Profile Dropdown */}
            <div className="relative">
              <div 
                className="flex items-center gap-sm cursor-pointer"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-primary-container">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="User headshot"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0MmqeK01XQZ88103gFjGzFgYizDLvBuROsC8tYJ7Ma8m46-gKQ9LsPawre1UL2xzIWQFWdFEO3LfIaBe0mt4V7IBtymZeg_bKLt0mdcfFitD2uWWl9y1vTXjn0EtzWPScnVtLkM-1TeF0AQ_EvYUcEKyynJCccDpp60wOP9lUDx9SJl_1FPfhjhXqRlr3BQnkxPBLUyC2Zcu1istNOZHZLCfhybSKoE7q7Wnkw_rlvDXLH8Wh3OmSuXikXfuDMWYE6D6efWHbKYc"
                  />
                </div>
                <div className="hidden md:block select-none">
                  <p className="text-body-sm font-bold text-on-surface">Dr. Sarah Jenkins</p>
                  <p className="text-[10px] text-secondary uppercase font-semibold">Administrator</p>
                </div>
              </div>

              {userDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant/30 rounded-lg shadow-xl py-1 z-20">
                    <Link to="/profile" className="block px-4 py-2 text-body-sm hover:bg-surface-container-low text-on-surface" onClick={() => setUserDropdownOpen(false)}>My Profile</Link>
                    <Link to="/reports" className="block px-4 py-2 text-body-sm hover:bg-surface-container-low text-on-surface" onClick={() => setUserDropdownOpen(false)}>System Stats</Link>
                    <hr className="my-1 border-outline-variant/20" />
                    <button 
                      onClick={() => {
                        setUserDropdownOpen(false);
                        handleLogout();
                      }} 
                      className="w-full text-left block px-4 py-2 text-body-sm hover:bg-surface-container-low text-error font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic page container */}
        <main className="flex-1 p-md sm:p-lg overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
