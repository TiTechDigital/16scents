"use client";
import { Package, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setError(null);
      try {
        const res = await fetch("/api/admin/metrics", { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Failed to load dashboard");
        if (!cancelled) setMetrics(data.metrics);
      } catch (e: any) {
        if (!cancelled) setError(e?.message || "Failed to load dashboard");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = [
    {
      name: "Fragrances",
      value: metrics ? String(metrics.productsCount ?? 0) : "—",
      icon: Package,
    },
    {
      name: "Admin users",
      value: metrics ? String(metrics.usersCount ?? 0) : "—",
      icon: Users,
    },
  ];

  const actions = [
    { href: "/admin/products/add", label: "Add fragrance" },
    { href: "/admin/products", label: "Manage fragrances" },
    { href: "/admin/content", label: "Edit site content" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div>
          <h1 className="text-4xl font-serif font-light text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 font-light">
            Manage the 16scents fragrance showcase.
          </p>
        </div>
        <Link
          href="/admin/products/add"
          className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors"
        >
          Add fragrance
        </Link>
      </div>

      {error ? (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="p-3 w-fit bg-gray-100 rounded-xl group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-gray-600" />
              </div>
              <div className="mt-6">
                <p className="text-3xl font-serif font-light text-gray-900 mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600 font-light">{stat.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8">
        <h2 className="text-2xl font-serif font-light mb-6">Quick actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {actions.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
