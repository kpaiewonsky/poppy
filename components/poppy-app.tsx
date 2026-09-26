"use client";

import { useEffect, useMemo, useState } from "react";
import type { Sale } from "@/data/sales";
import type { Store } from "@/data/stores";

const STORAGE_KEY = "poppy-selected-stores";

export function PoppyApp({ mode }: { mode: "dashboard" | "stores" | "notifications" }) {
  const [stores, setStores] = useState<Store[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initialSelection = saved ? JSON.parse(saved) : ["target", "nike", "bestbuy"];
    setSelectedStores(initialSelection);

    Promise.all([
      fetch("/api/stores").then((res) => res.json()),
      fetch(`/api/sales?stores=${encodeURIComponent(initialSelection.join(","))}`).then((res) => res.json()),
    ])
      .then(([storeData, saleData]) => {
        setStores(storeData);
        setSales(saleData);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedStores.length > 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedStores));
      fetch(`/api/sales?stores=${encodeURIComponent(selectedStores.join(","))}`)
        .then((res) => res.json())
        .then((saleData) => setSales(saleData));
    } else {
      fetch("/api/sales")
        .then((res) => res.json())
        .then((saleData) => setSales(saleData));
    }
  }, [selectedStores]);

  const storeMap = useMemo(
    () => Object.fromEntries(stores.map((store) => [store.id, store])),
    [stores]
  );

  const filteredSales = useMemo(
    () => sales.filter((sale) => selectedStores.includes(sale.storeId)).slice(0, mode === "dashboard" ? 4 : 10),
    [mode, sales, selectedStores]
  );

  const toggleStore = (id: string) => {
    setSelectedStores((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      return [...current, id];
    });
  };

  const dashboardCards = [
    { label: "Saved stores", value: selectedStores.length.toString() },
    { label: "Upcoming sales", value: filteredSales.length.toString() },
    { label: "Peak alert", value: filteredSales[0]?.discount ?? "30%" },
  ];

  if (loading) {
    return <div className="rounded-3xl bg-white p-8 text-center text-slate-600 shadow-soft">Loading your shopping alerts...</div>;
  }

  if (mode === "stores") {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Follow stores</p>
              <h2 className="text-3xl font-bold text-slate-900">Choose the brands you want to track</h2>
            </div>
            <span className="rounded-full bg-poppy-100 px-3 py-1 text-sm font-semibold text-poppy-700">
              {selectedStores.length} selected
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stores.map((store) => {
              const checked = selectedStores.includes(store.id);

              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => toggleStore(store.id)}
                  className={`rounded-3xl border p-5 text-left shadow-sm transition ${
                    checked ? "border-poppy-300 bg-poppy-50 ring-2 ring-poppy-200" : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${store.accent} text-lg font-bold text-white`}>
                        {store.name.slice(0, 1)}
                      </div>
                      <div>
                        <p className="text-lg font-bold text-slate-900">{store.name}</p>
                        <p className="text-sm text-slate-500">{store.category}</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${checked ? "bg-poppy-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                      {checked ? "Following" : "Follow"}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600">{store.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "notifications") {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Alerts</p>
              <h2 className="text-3xl font-bold text-slate-900">Sale notifications</h2>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
              {filteredSales.length} upcoming
            </span>
          </div>

          <div className="space-y-4">
            {filteredSales.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                Follow a few stores to see your alerts here.
              </div>
            ) : (
              filteredSales.map((sale) => (
                <div key={sale.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                        {storeMap[sale.storeId]?.name}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900">{sale.title}</h3>
                    </div>
                    <span className="rounded-full bg-poppy-100 px-2.5 py-1 text-xs font-semibold text-poppy-700">
                      {sale.discount}
                    </span>
                  </div>

                  <p className="mb-2 text-sm text-slate-600">{sale.description}</p>
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>Ends {sale.endsAt}</span>
                    <span>Sent to your email</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {dashboardCards.map((card) => (
          <div key={card.label} className="rounded-3xl bg-white p-5 shadow-soft">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-soft">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Upcoming deals</p>
            <h2 className="text-3xl font-bold text-slate-900">Your sale radar</h2>
          </div>
          <span className="rounded-full bg-poppy-100 px-3 py-1 text-sm font-semibold text-poppy-700">
            {selectedStores.length} stores tracked
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {filteredSales.map((sale) => {
            const store = storeMap[sale.storeId];

            return (
              <div key={sale.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${store.accent} text-lg font-bold text-white`}>
                      {store.name.slice(0, 1)}
                    </div>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{store.name}</p>
                      <h3 className="text-xl font-bold text-slate-900">{sale.title}</h3>
                    </div>
                  </div>

                  <span className="rounded-full bg-poppy-100 px-2.5 py-1 text-xs font-bold text-poppy-700">
                    {sale.discount}
                  </span>
                </div>

                <p className="mb-4 text-sm text-slate-600">{sale.description}</p>

                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Ends {sale.endsAt}</span>
                  <span className="font-medium text-emerald-600">New alert</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
