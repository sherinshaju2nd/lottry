"use client";

import { useId, useMemo, useState } from "react";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/format";
import {
  computeLotteryPayout,
  formatRupees,
  formatRupeesInWords,
  type RupeeUnits,
  type TaxRegime,
} from "@/lib/lotteryTax";

/** Kerala lottery prize tax calculator: prize → commission, TDS, surcharge, cess and net amount. */

const QUICK_AMOUNTS: ReadonlyArray<number> = [
  5_000, 1_00_000, 5_00_000, 25_00_000, 1_00_00_000, 12_00_00_000, 25_00_00_000, 30_00_00_000,
];
const MAX_PRIZE = 1_000_00_00_000; // ₹1,000 crore: far above any Kerala prize, guards silly input.
const DEFAULT_PRIZE = 1_00_00_000;

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", textAlign: "left", verticalAlign: "top" } as const;
const amountCellStyle = { ...cellStyle, textAlign: "right", whiteSpace: "nowrap" } as const;

/** "1,00,00,000" / "₹ 1 00 00 000" → 10000000; invalid → null. */
const parseAmount = (raw: string): number | null => {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length === 0) return null;
  const value = Number(digits);
  return Number.isFinite(value) ? Math.min(value, MAX_PRIZE) : null;
};

const TaxCalculator = () => {
  const t = useT("taxCalculator");
  const locale = useLocale();
  const units = useMemo<RupeeUnits>(() => ({ crore: t("unitCrore"), lakh: t("unitLakh") }), [t]);
  const inWords = (amount: number) => formatRupeesInWords(amount, units);
  const groupDigits = (amount: number) => formatNumber(locale, amount);

  const inputId = useId();
  const [rawAmount, setRawAmount] = useState<string>(() => groupDigits(DEFAULT_PRIZE));
  const [regime, setRegime] = useState<TaxRegime>("new");

  const prize = parseAmount(rawAmount) ?? 0;
  const result = computeLotteryPayout({ prize, regime });
  const { commission, afterCommission, tds, surchargeRate, surcharge, cess, totalTax, paidAfterTds, net, notes } = result;

  const rows: ReadonlyArray<{ label: string; value: string; strong?: boolean; negative?: boolean }> = [
    { label: t("rowPrize"), value: formatRupees(result.prize) },
    { label: t("rowCommission"), value: formatRupees(commission), negative: true },
    { label: t("rowAfterCommission"), value: formatRupees(afterCommission) },
    { label: t("rowTds"), value: formatRupees(tds), negative: true },
    { label: t("rowPaid"), value: formatRupees(paidAfterTds) },
    { label: t("rowSurcharge", { rate: Math.round(surchargeRate * 100) }), value: formatRupees(surcharge), negative: true },
    { label: t("rowCess"), value: formatRupees(cess), negative: true },
    { label: t("rowTotalTax"), value: formatRupees(totalTax) },
    { label: t("rowNet"), value: formatRupees(net), strong: true },
  ];

  const buttonStyle = (active: boolean) =>
    ({
      padding: "6px 12px",
      borderRadius: 999,
      border: `1px solid ${active ? "#0B3C5D" : "#CBD5E1"}`,
      background: active ? "#0B3C5D" : "#FFFFFF",
      color: active ? "#FFFFFF" : "#0B3C5D",
      fontWeight: 700,
      fontSize: "0.85rem",
      cursor: "pointer",
    }) as const;

  return (
    <section
      aria-label={t("calcAria")}
      style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 16, background: "#F8FAFC", margin: "16px 0" }}
    >
      <label htmlFor={inputId} style={{ display: "block", fontWeight: 800, color: "#0B3C5D", marginBottom: 6 }}>
        {t("prizeInputLabel")}
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={rawAmount}
        onChange={(event) => setRawAmount(event.target.value)}
        onBlur={() => {
          const value = parseAmount(rawAmount);
          setRawAmount(value === null ? "" : groupDigits(value));
        }}
        style={{
          width: "100%",
          maxWidth: 360,
          padding: "10px 12px",
          fontSize: "1.1rem",
          border: "1px solid #94A3B8",
          borderRadius: 8,
        }}
      />
      <p style={{ margin: "4px 0 10px", fontSize: "0.9rem", color: "#475569" }} aria-live="polite">
        {prize > 0 ? `${formatRupees(prize)} (${inWords(prize)})` : t("enterPrize")}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {QUICK_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => setRawAmount(groupDigits(amount))}
            style={buttonStyle(prize === amount)}
            aria-pressed={prize === amount}
          >
            {inWords(amount)}
          </button>
        ))}
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: "0 0 14px" }}>
        <legend style={{ fontWeight: 800, color: "#0B3C5D", marginBottom: 6 }}>{t("regimeLegend")}</legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(["new", "old"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setRegime(option)}
              style={buttonStyle(regime === option)}
              aria-pressed={regime === option}
            >
              {option === "new" ? t("regimeNewDefault") : t("regimeOldButton")}
            </button>
          ))}
        </div>
      </fieldset>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem", background: "#FFFFFF" }}>
          <caption style={{ textAlign: "left", fontWeight: 800, color: "#0B3C5D", paddingBottom: 6 }}>
            {t("breakdownCaption", { amount: inWords(prize), regime: regime === "new" ? t("regimeNewName") : t("regimeOldName") })}
          </caption>
          <tbody>
            {rows.map(({ label, value, strong, negative }) => (
              <tr key={label} style={strong ? { background: "#ECFDF5" } : undefined}>
                <th scope="row" style={{ ...cellStyle, fontWeight: strong ? 800 : 500 }}>
                  {label}
                </th>
                <td
                  style={{
                    ...amountCellStyle,
                    fontWeight: strong ? 900 : 600,
                    color: strong ? "#047857" : negative ? "#B91C1C" : "#1E293B",
                  }}
                >
                  {negative && value !== formatRupees(0) ? `− ${value}` : value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "10px 0 0", fontWeight: 800, color: "#047857" }}>
        {t("takeHome", { net: formatRupees(net), netWords: inWords(net), prize: inWords(prize) })}
      </p>

      <ul style={{ margin: "10px 0 0", paddingLeft: 20, fontSize: "0.88rem", color: "#475569" }}>
        {notes.map(({ key, rate }) => (
          <li key={key}>{t(key, { rate, regime: regime === "new" ? t("taxRegimeNew") : t("taxRegimeOld") })}</li>
        ))}
      </ul>
    </section>
  );
};

export default TaxCalculator;
