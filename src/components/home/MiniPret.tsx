"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

const eur = (n: number, d = 0) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: d, maximumFractionDigits: d });

/** Démonstration vivante : mensualité d'un prêt (même formule que le simulateur complet). */
export default function MiniPret() {
  const id = useId();
  const [montant, setMontant] = useState(250000);
  const [duree, setDuree] = useState(20);
  const [taux, setTaux] = useState(3.5);

  const n = duree * 12;
  const t = taux / 100 / 12;
  const mensualite = t === 0 ? montant / n : (montant * t) / (1 - Math.pow(1 + t, -n));
  const cout = mensualite * n - montant;
  const partInterets = Math.min(100, Math.max(0, (cout / (mensualite * n)) * 100));

  const rows = [
    { key: "montant", label: "Montant emprunté", value: eur(montant), min: 20000, max: 800000, step: 5000, v: montant, set: setMontant },
    { key: "duree", label: "Durée", value: `${duree} ans`, min: 5, max: 30, step: 1, v: duree, set: setDuree },
    { key: "taux", label: "Taux nominal", value: `${taux.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} %`, min: 0.5, max: 6, step: 0.05, v: taux, set: setTaux },
  ];

  return (
    <div className="panel p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Essayez, c&apos;est instantané</p>
        <span className="chip !h-7 !text-[12px]">Prêt immobilier</span>
      </div>

      <div className="mt-6 grid gap-5">
        {rows.map((r) => (
          <div key={r.key}>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={`${id}-${r.key}`} className="text-[14px] font-medium text-ink-2">
                {r.label}
              </label>
              <output htmlFor={`${id}-${r.key}`} className="num text-[15px] font-semibold text-ink">
                {r.value}
              </output>
            </div>
            <input
              id={`${id}-${r.key}`}
              type="range"
              min={r.min}
              max={r.max}
              step={r.step}
              value={r.v}
              onChange={(e) => r.set(Number(e.target.value))}
              className="mt-2 w-full h-2 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-2xl bg-ink p-5 text-white">
        <p className="text-[13px] text-white/60">Mensualité hors assurance</p>
        <p className="num mt-1 text-[40px] font-semibold leading-none tracking-[-0.03em]" aria-live="polite">
          {eur(mensualite, 2)}
          <span className="ml-1 text-[16px] font-medium text-white/60">/ mois</span>
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <div className="h-full rounded-full bg-[var(--brand-light)] transition-[width] duration-300" style={{ width: `${100 - partInterets}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-[12.5px] text-white/60">
          <span>Capital {eur(montant)}</span>
          <span>Intérêts {eur(cout)}</span>
        </div>
      </div>

      <Link href="/outils/simulateur-pret-immobilier" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:text-brand-2">
        Simulation complète avec assurance et tableau d&apos;amortissement
        <IconArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}
