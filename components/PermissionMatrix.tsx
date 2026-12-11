"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

const modules = ["Brands", "Customers", "Reports", "Expenses"] as const;
type Mod = (typeof modules)[number];
type Perm = { view: boolean; create: boolean };
type Matrix = Record<string, Record<Mod, Perm>>;

const p = (view: boolean, create: boolean): Perm => ({ view, create });

const initial: Matrix = {
  Viewer: {
    Brands: p(true, false),
    Customers: p(true, false),
    Reports: p(true, false),
    Expenses: p(false, false),
  },
  Editor: {
    Brands: p(true, true),
    Customers: p(true, true),
    Reports: p(true, false),
    Expenses: p(true, true),
  },
  Manager: {
    Brands: p(true, true),
    Customers: p(true, true),
    Reports: p(true, true),
    Expenses: p(true, false),
  },
};

const roles = Object.keys(initial);

export default function PermissionMatrix() {
  const { c } = useLang();
  const t = c.permission;
  const [role, setRole] = useState(roles[0]);
  const [matrix, setMatrix] = useState<Matrix>(initial);

  const toggle = (m: Mod, key: keyof Perm) => {
    setMatrix((prev) => {
      const cur = prev[role][m];
      let next: Perm;
      if (key === "view") {
        const view = !cur.view;
        next = { view, create: view ? cur.create : false };
      } else {
        const create = !cur.create;
        next = { view: create ? true : cur.view, create };
      }
      return { ...prev, [role]: { ...prev[role], [m]: next } };
    });
  };

  const current = matrix[role];
  const canView = modules.filter((m) => current[m].view).length;
  const canCreate = modules.filter((m) => current[m].create).length;

  return (
    <div className="rounded-lg border border-white/15 bg-[#111a30] p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{t.title}</h3>
        <span className="text-xs text-white/60">{t.example}</span>
      </div>

      <div role="radiogroup" aria-label={t.roleGroup} className="mt-4 inline-flex rounded border border-white/15 p-0.5">
        {roles.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={role === r}
            onClick={() => setRole(r)}
            className={`h-9 rounded-sm px-4 text-sm transition-colors ${
              role === r ? "bg-[#f4d98e] text-[#0a0f1d]" : "text-white/65 hover:text-white"
            }`}
          >
            {t.roles[r as keyof typeof t.roles]}
          </button>
        ))}
      </div>

      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="border-b border-white/15 text-left text-xs text-white/60">
            <th scope="col" className="py-2 font-medium">
              {t.module}
            </th>
            <th scope="col" className="w-20 py-2 text-center font-medium">
              {t.view}
            </th>
            <th scope="col" className="w-20 py-2 text-center font-medium">
              {t.create}
            </th>
          </tr>
        </thead>
        <tbody>
          {modules.map((m) => (
            <tr key={m} className="border-b border-white/15 last:border-0">
              <th scope="row" className="py-3 text-left font-normal">
                {t.modules[m]}
              </th>
              {(["view", "create"] as const).map((k) => (
                <td key={k} className="py-3 text-center">
                  <input
                    type="checkbox"
                    checked={current[m][k]}
                    onChange={() => toggle(m, k)}
                    aria-label={t.aria(t.roles[role as keyof typeof t.roles], k, t.modules[m])}
                    className="h-4 w-4 cursor-pointer accent-[#e8b866]"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-3 text-sm text-white/60" aria-live="polite">
        {t.summary(t.roles[role as keyof typeof t.roles], canView, modules.length, canCreate)}
      </p>
    </div>
  );
}
