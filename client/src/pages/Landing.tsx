import { ArrowRight, Boxes, ClipboardList, Package, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Customer Management',
    description: 'Keep customer details, communication, and follow-ups in one polished dashboard.',
    icon: Users,
  },
  {
    title: 'Product & Inventory',
    description: 'Track items, stock movements, and warehouse status with clarity and speed.',
    icon: Package,
  },
  {
    title: 'Sales Challans',
    description: 'Create and confirm challans with inventory-aware workflows that reduce manual work.',
    icon: ClipboardList,
  },
  {
    title: 'Team Access Control',
    description: 'Role-based workflows make sure each team member sees only the tools they need.',
    icon: ShieldCheck,
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-7">
          <Link to="/" className="flex items-center gap-3" aria-label="FundsRoom home">
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-indigo-100 text-lg font-black text-indigo-700">F</div>
            <div>
              <p className="text-lg font-semibold text-slate-900">FundsRoom</p>
              <p className="text-sm text-slate-500">Operations portal</p>
            </div>
          </Link>
          <Link className="btn !px-5" to="/login">
            Sign in <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-7 sm:py-20">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
              <Boxes size={16} /> Built for modern teams
            </span>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              A streamlined workspace for managing inventory, customers, and sales.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Focus on your work with a minimal interface built for clarity and speed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="btn" to="/login">
                Get started <ArrowRight size={17} />
              </Link>
              <a className="btn-secondary" href="#features">
                Explore features
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="border-b border-slate-200 pb-5">
              <p className="text-sm uppercase tracking-[0.26em] text-slate-500">Workspace overview</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">All the tools your team needs in a simple layout.</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Preview label="Customers" icon={Users} />
              <Preview label="Products" icon={Package} />
              <Preview label="Inventory" icon={Boxes} />
              <Preview label="Challans" icon={ClipboardList} />
            </div>
          </div>
        </section>

        <section id="features" className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <article key={title} className="feature-card">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-900">
                <Icon size={20} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-3xl bg-indigo-100 text-sm font-black text-indigo-700">F</div>
            <span className="font-semibold text-slate-900">FundsRoom</span>
          </div>
          <p>Internal operations portal with a minimal new look.</p>
        </div>
      </footer>
    </div>
  );
}

function Preview({ label, icon: Icon }: { label: string; icon: typeof Users }) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-100 text-slate-900">
        <Icon size={18} />
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-900">{label}</p>
      <div className="mt-3 h-1.5 w-2/3 rounded-full bg-slate-200" />
    </div>
  );
}
