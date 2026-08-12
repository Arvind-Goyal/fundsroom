import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BarChart3, Boxes, ClipboardList, LogOut, Menu, Package, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const items = [
  { label: 'Dashboard', to: '/dashboard', roles: ['ADMIN', 'SALES', 'WAREHOUSE', 'ACCOUNTS'], icon: BarChart3 },
  { label: 'Customers', to: '/customers', roles: ['ADMIN', 'SALES', 'ACCOUNTS'], icon: Users },
  { label: 'Products', to: '/products', roles: ['ADMIN', 'SALES', 'WAREHOUSE', 'ACCOUNTS'], icon: Package },
  { label: 'Inventory', to: '/inventory', roles: ['ADMIN', 'WAREHOUSE'], icon: Boxes },
  { label: 'Sales Challans', to: '/challans', roles: ['ADMIN', 'SALES', 'ACCOUNTS'], icon: ClipboardList },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const initials = user?.name
    .split(' ')
    .map((name) => name[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const nav = (
    <nav className="space-y-2 px-2">
      {items
        .filter((item) => item.roles.includes(user!.role))
        .map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white px-4 py-6 transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 pb-5 px-2">
          <div className="grid h-11 w-11 place-items-center rounded-3xl bg-indigo-100 text-lg font-black text-indigo-700">F</div>
          <div>
            <p className="text-lg font-semibold text-slate-900">FundsRoom</p>
            <p className="text-sm text-slate-500">Operations</p>
          </div>
          <button
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="ml-auto text-slate-500 hover:text-slate-900 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 overflow-y-auto px-1">
          <p className="px-4 pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Workspace</p>
          {nav}
        </div>

        <div className="mt-auto px-2 pb-4">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>

        <footer className="border-t border-slate-200 px-4 py-4 text-xs text-slate-500">© 2026 FundsRoom</footer>
      </aside>

      {open && (
        <button
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-slate-100/80 lg:hidden"
        />
      )}

      <main className="min-w-0 flex-1 lg:ml-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation"
              className="rounded-2xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="hidden text-sm text-slate-500 lg:block">Operations dashboard</div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 sm:mt-0">
            <div className="text-sm text-slate-500">Ready for today’s work</div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.role}</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 text-sm font-black text-indigo-700">
                {initials}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="glass-panel p-6 sm:p-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
