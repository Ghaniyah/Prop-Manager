import Link from "next/link";
import { Building2, BellRing, CreditCard, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: CreditCard,
    title: "Rent collection & reminders",
    description:
      "Track every payment, send reminders before due dates, and reduce late rent with a single automated workflow.",
  },
  {
    icon: Building2,
    title: "Tenant & lease snapshot",
    description:
      "Keep occupancy, lease dates, and contact details organized so every property stays easy to manage.",
  },
  {
    icon: Wrench,
    title: "Maintenance requests",
    description:
      "Capture repair issues, assign them quickly, and monitor the status of each task from open to resolved.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold">PropManager</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <a href="#insights">Insights</a>
        </nav>

        <Button asChild>
          <Link href="/dashboard">Open dashboard</Link>
        </Button>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-14">
        <div>
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            For landlords & property teams
          </span>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
            Keep rent, tenants, and repairs in one calm dashboard.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            PropManager helps small property owners stay on top of cash flow, occupancy, and maintenance without juggling spreadsheets and messages.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Explore the dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#features">See key features</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8 text-sm text-slate-600">
            <div>
              <p className="text-2xl font-bold text-slate-900">32</p>
              <p>Units tracked</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">₦2.4M</p>
              <p>Monthly collections</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">94%</p>
              <p>Occupancy rate</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
          <div className="rounded-2xl bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">This month</p>
                <p className="mt-2 text-3xl font-bold">₦2.4M</p>
              </div>
              <BellRing className="h-8 w-8 text-blue-300" />
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-slate-800 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Rent due this week</span>
                  <span className="font-semibold text-emerald-300">12</span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-800 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Late payments</span>
                  <span className="font-semibold text-amber-300">4</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Occupied units</p>
              <p className="mt-2 text-2xl font-bold">30/32</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Maintenance</p>
              <p className="mt-2 text-2xl font-bold">6 open</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Core idea</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">A focused property operations hub</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="h-full border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="workflow" className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">1</p>
              <h3 className="mt-4 text-2xl font-bold">Track income</h3>
              <p className="mt-3 text-slate-300">
                View rent collection trends and spot delayed payments before they become a problem.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">2</p>
              <h3 className="mt-4 text-2xl font-bold">Manage tenants</h3>
              <p className="mt-3 text-slate-300">
                Keep profiles, rent amounts, and lease state in one place for easy property operations.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">3</p>
              <h3 className="mt-4 text-2xl font-bold">Resolve issues</h3>
              <p className="mt-3 text-slate-300">
                Review maintenance requests and keep repairs moving without losing context.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="insights" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-slate-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Why it matters</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight">Property owners need fewer tools and clearer visibility.</h3>
          <p className="mt-4 max-w-2xl text-slate-600">
            This MVP focuses on the core property management workflow: collecting rent, managing tenant profiles, and monitoring service issues in a single system.
          </p>
        </div>
      </section>
    </main>
  );
}