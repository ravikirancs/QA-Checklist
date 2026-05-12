"use client";

import { useState, type ReactNode } from "react";
import { BADGE, CHECKS, PRIORITY_SITES } from "./checks";
import type { SiteId } from "./types";

export default function QAChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    CHECKS.forEach((c) => {
      initial[c.category] = true;
    });
    return initial;
  });
  const [filterSite, setFilterSite] = useState<"all" | SiteId>("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "done" | "todo">("all");
  const [filterGroup, setFilterGroup] = useState<"all" | "frontend" | "cms">("all");
  const [activeHow, setActiveHow] = useState<string | null>(null);

  const allItems = CHECKS.flatMap((c) => c.items);
  const total = allItems.length;
  const done = Object.values(checked).filter(Boolean).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const getFiltered = (items: (typeof CHECKS)[number]["items"]) =>
    items.filter((item) => {
      const site = filterSite === "all" || item.sites.includes(filterSite);
      const status =
        filterStatus === "all" ||
        (filterStatus === "done" && checked[item.id]) ||
        (filterStatus === "todo" && !checked[item.id]);
      return site && status;
    });

  const catPct = (items: (typeof CHECKS)[number]["items"]) => {
    const d = items.filter((i) => checked[i.id]).length;
    return items.length ? Math.round((d / items.length) * 100) : 0;
  };

  const visibleChecks = CHECKS.filter(
    (c) =>
      filterGroup === "all" ||
      (filterGroup === "frontend" && c.badge === "Frontend") ||
      (filterGroup === "cms" && !c.badge),
  );

  const frontendTotal = CHECKS.filter((c) => c.badge).flatMap((c) => c.items).length;
  const cmsTotal = CHECKS.filter((c) => !c.badge).flatMap((c) => c.items).length;

  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        maxWidth: 900,
        margin: "0 auto",
        padding: "24px 16px",
        color: "var(--color-text-primary)",
      }}
    >
      <h2 className="sr-only">QA Checklist for Contentstack Marketing Properties</h2>

      <div style={{ marginBottom: 22 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 5,
          }}
        >
          <span style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.5px" }}>QA Checklist</span>
          <span
            style={{
              fontSize: 11,
              padding: "3px 9px",
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 20,
              color: "var(--color-text-secondary)",
              fontWeight: 500,
            }}
          >
            contentstack.com · docs · academy
          </span>
          <span
            style={{
              fontSize: 11,
              padding: "3px 9px",
              background: BADGE.bg,
              border: `0.5px solid ${BADGE.border}`,
              borderRadius: 20,
              color: BADGE.color,
              fontWeight: 600,
            }}
          >
            Visual · Responsive · Browser
          </span>
        </div>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>
          Next.js · Contentstack CMS · GitHub Actions — expand any item for developer how-to guide
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 8,
          marginBottom: 18,
        }}
      >
        {[
          { label: "Total checks", value: total, c: "#4F46E5" },
          { label: "Frontend / Visual", value: frontendTotal, c: "#DB2777" },
          { label: "CMS / DevOps", value: cmsTotal, c: "#059669" },
          { label: "Completed", value: done, c: pct === 100 ? "#059669" : "#D97706" },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: "var(--color-background-secondary)",
              borderRadius: 10,
              padding: "12px 10px",
              border: "0.5px solid var(--color-border-tertiary)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, color: s.c, lineHeight: 1.1 }}>{s.value}</div>
            <div
              style={{
                fontSize: 11,
                color: "var(--color-text-secondary)",
                marginTop: 3,
                lineHeight: 1.3,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          background: "var(--color-background-secondary)",
          borderRadius: 10,
          padding: "13px 16px",
          marginBottom: 18,
          border: "0.5px solid var(--color-border-tertiary)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>Overall progress</span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: pct === 100 ? "#059669" : "var(--color-text-primary)",
            }}
          >
            {done}/{total} · {pct}%
          </span>
        </div>
        <div
          style={{
            height: 7,
            background: "var(--color-border-tertiary)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: pct === 100 ? "#059669" : "#7C3AED",
              borderRadius: 8,
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <FilterGroup
          label="Category"
          options={
            [
              ["all", "All"],
              ["frontend", "Frontend"],
              ["cms", "CMS / DevOps"],
            ] as const
          }
          value={filterGroup}
          onChange={(v) => setFilterGroup(v)}
          activeColor="#7C3AED"
        />
        <FilterGroup
          label="Site"
          options={
            [
              ["all", "All sites"],
              ["contentstack.com", "contentstack.com"],
              ["docs", "Docs"],
              ["academy", "Academy"],
            ] as const
          }
          value={filterSite}
          onChange={(v) => setFilterSite(v as "all" | SiteId)}
          activeColor="#0891B2"
        />
        <div style={{ marginLeft: "auto" }}>
          <FilterGroup
            label="Status"
            options={
              [
                ["all", "All"],
                ["todo", "To do"],
                ["done", "Done ✓"],
              ] as const
            }
            value={filterStatus}
            onChange={(v) => setFilterStatus(v)}
            activeColor="#059669"
          />
        </div>
      </div>

      {visibleChecks.map((cat) => {
        const filtered = getFiltered(cat.items);
        if (!filtered.length) return null;
        const open = expanded[cat.category] !== false;
        const p = catPct(cat.items);

        return (
          <div
            key={cat.category}
            style={{
              marginBottom: 12,
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <button
              type="button"
              onClick={() =>
                setExpanded((prev) => ({ ...prev, [cat.category]: !prev[cat.category] }))
              }
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 15px",
                background: "var(--color-background-secondary)",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: 16 }}>{cat.icon}</span>
              <span style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{cat.category}</span>
              {cat.badge && (
                <span
                  style={{
                    fontSize: 10,
                    padding: "2px 7px",
                    borderRadius: 10,
                    background: BADGE.bg,
                    color: BADGE.color,
                    border: `0.5px solid ${BADGE.border}`,
                    fontWeight: 600,
                  }}
                >
                  {cat.badge}
                </span>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div
                  style={{
                    width: 64,
                    height: 4,
                    background: "var(--color-border-tertiary)",
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${p}%`,
                      height: "100%",
                      background: cat.color,
                      borderRadius: 4,
                      transition: "width 0.3s",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--color-text-secondary)",
                    minWidth: 26,
                  }}
                >
                  {p}%
                </span>
              </div>
              <span
                style={{
                  fontSize: 10,
                  color: "var(--color-text-tertiary)",
                  transform: open ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform 0.2s",
                }}
              >
                ▼
              </span>
            </button>

            {open &&
              filtered.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: "13px 15px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 11,
                    borderTop: "0.5px solid var(--color-border-tertiary)",
                    background: checked[item.id]
                      ? "var(--color-background-secondary)"
                      : "var(--color-background-primary)",
                    transition: "background 0.15s",
                  }}
                >
                  <button
                    type="button"
                    aria-pressed={checked[item.id]}
                    onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 6,
                      border: `2px solid ${checked[item.id] ? cat.color : "var(--color-border-secondary)"}`,
                      background: checked[item.id] ? cat.color : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      flexShrink: 0,
                      marginTop: 1,
                      transition: "all 0.15s",
                      padding: 0,
                    }}
                  >
                    {checked[item.id] && (
                      <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>
                    )}
                  </button>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        style={{
                          fontWeight: 500,
                          fontSize: 14,
                          cursor: "pointer",
                          textDecoration: checked[item.id] ? "line-through" : "none",
                          color: checked[item.id]
                            ? "var(--color-text-secondary)"
                            : "var(--color-text-primary)",
                          flex: 1,
                          minWidth: 150,
                          background: "none",
                          border: "none",
                          padding: 0,
                          textAlign: "left",
                        }}
                      >
                        {item.title}
                      </button>
                      <div style={{ display: "flex", gap: 4, flexShrink: 0, flexWrap: "wrap" }}>
                        {item.sites.map((s) => (
                          <span
                            key={s}
                            style={{
                              fontSize: 10,
                              padding: "2px 7px",
                              borderRadius: 10,
                              background: PRIORITY_SITES[s].bg,
                              color: PRIORITY_SITES[s].color,
                              fontWeight: 500,
                              border: `0.5px solid ${PRIORITY_SITES[s].color}33`,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {PRIORITY_SITES[s].label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: 13,
                        color: "var(--color-text-secondary)",
                        margin: "4px 0 0",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveHow(activeHow === item.id ? null : item.id)}
                      style={{
                        marginTop: 8,
                        fontSize: 11,
                        padding: "4px 10px",
                        borderRadius: 6,
                        border: `0.5px solid ${activeHow === item.id ? cat.color : "var(--color-border-tertiary)"}`,
                        background: activeHow === item.id ? cat.lightColor : "transparent",
                        color: activeHow === item.id ? cat.color : "var(--color-text-secondary)",
                        cursor: "pointer",
                        fontWeight: 500,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <span style={{ fontSize: 8 }}>{activeHow === item.id ? "▲" : "▶"}</span>
                      {activeHow === item.id ? "Hide guide" : "Developer how-to guide"}
                    </button>

                    {activeHow === item.id && (
                      <div
                        style={{
                          marginTop: 10,
                          padding: 14,
                          background: "var(--color-background-secondary)",
                          borderRadius: 8,
                          border: `0.5px solid ${cat.color}55`,
                        }}
                      >
                        <HowTo content={item.how} color={cat.color} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        );
      })}

      <div
        style={{
          marginTop: 18,
          padding: "12px 15px",
          background: "var(--color-background-secondary)",
          borderRadius: 10,
          border: "0.5px solid var(--color-border-tertiary)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
          {done} of {total} checks complete · {total - done} remaining
        </span>
        <button
          type="button"
          onClick={() => setChecked({})}
          style={{
            fontSize: 12,
            padding: "5px 12px",
            borderRadius: 6,
            border: "0.5px solid var(--color-border-tertiary)",
            background: "transparent",
            color: "var(--color-text-secondary)",
            cursor: "pointer",
          }}
        >
          Reset all
        </button>
      </div>
    </div>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  activeColor,
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
  activeColor: string;
}) {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 11, color: "var(--color-text-secondary)", marginRight: 2 }}>
        {label}:
      </span>
      {options.map(([v, l]) => (
        <button
          type="button"
          key={v}
          onClick={() => onChange(v)}
          style={{
            fontSize: 11,
            padding: "4px 11px",
            borderRadius: 20,
            border: `0.5px solid ${value === v ? activeColor : "var(--color-border-tertiary)"}`,
            background: value === v ? activeColor : "transparent",
            color: value === v ? "#fff" : "var(--color-text-secondary)",
            cursor: "pointer",
            fontWeight: 500,
            transition: "all 0.15s",
          }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function HowTo({ content, color }: { content: string; color: string }) {
  const lines = content.split("\n");
  const els: ReactNode[] = [];
  let code: string[] = [];
  let inCode = false;

  lines.forEach((line, i) => {
    if (line.startsWith("```")) {
      if (!inCode) {
        inCode = true;
        code = [];
      } else {
        els.push(
          <pre
            key={i}
            style={{
              background: "#1a1b26",
              color: "#a9b1d6",
              borderRadius: 8,
              padding: "12px 14px",
              fontSize: 12,
              overflowX: "auto",
              margin: "8px 0",
              lineHeight: 1.65,
              fontFamily: "monospace",
              border: "0.5px solid rgba(255,255,255,0.07)",
            }}
          >
            <code>{code.join("\n")}</code>
          </pre>,
        );
        inCode = false;
        code = [];
      }
    } else if (inCode) {
      code.push(line);
    } else if (line.startsWith("# ")) {
      els.push(
        <p
          key={i}
          style={{
            fontWeight: 600,
            fontSize: 13,
            margin: "0 0 8px",
            color: "var(--color-text-primary)",
          }}
        >
          {line.slice(2)}
        </p>,
      );
    } else if (/^\*\*.*\*\*$/.test(line)) {
      els.push(
        <p key={i} style={{ fontWeight: 600, fontSize: 12, margin: "10px 0 3px", color }}>
          {line.replace(/\*\*/g, "")}
        </p>,
      );
    } else if (line.trim()) {
      const html = line
        .replace(/\*\*(.*?)\*\*/g, (_, t: string) => `<strong style="font-weight:600">${t}</strong>`)
        .replace(
          /`([^`]+)`/g,
          (_, t: string) =>
            `<code style="background:rgba(0,0,0,0.09);padding:1px 5px;border-radius:4px;font-family:monospace;font-size:11px;color:${color}">${t}</code>`,
        );
      els.push(
        <p
          key={i}
          style={{ fontSize: 13, margin: "3px 0", lineHeight: 1.6, color: "var(--color-text-secondary)" }}
          dangerouslySetInnerHTML={{ __html: html }}
        />,
      );
    }
  });

  return <div>{els}</div>;
}
