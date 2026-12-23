"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { WIDGET_BY_EVENT, loadWidget, type WidgetName } from "@/lib/globalWidgets";
import { useT } from "@/lib/i18n/client";

/**
 * The AI assistant, ticket scanner and iOS / Windows install guides. Each one is downloaded the
 * first time it is opened (~3,000 lines of code most visits never use). The event that asked for it
 * is kept and replayed once the dialog has mounted, so no tap is lost on a slow phone.
 */

type LoadedWidgets = Partial<Record<WidgetName, ComponentType<{ variant?: "dialog-only" }>>>;
type Status = { state: "idle" } | { state: "loading" } | { state: "failed"; event: Event };

const IDLE: Status = { state: "idle" };
const FAILED_MESSAGE_MS = 8000;

const replay = ({ type, detail }: CustomEvent) => window.dispatchEvent(new CustomEvent(type, { detail }));

export default function LazyGlobalWidgets() {
  const t = useT("common");
  const [widgets, setWidgets] = useState<LoadedWidgets>({});
  const [status, setStatus] = useState<Status>(IDLE);
  /** Events waiting for their dialog. */
  const pending = useRef<CustomEvent[]>([]);
  /** Dialogs that are mounted and handle their events themselves. */
  const mounted = useRef(new Set<WidgetName>());

  useEffect(() => {
    let active = true;
    const open = async (event: Event) => {
      const name = WIDGET_BY_EVENT[event.type];
      if (!name || mounted.current.has(name)) return;
      // Several taps while it loads open it once.
      if (pending.current.some(({ type }) => type === event.type)) return;
      pending.current = [...pending.current, event as CustomEvent];
      setStatus({ state: "loading" });
      try {
        const Widget = await loadWidget(name);
        if (active) setWidgets((current) => ({ ...current, [name]: Widget }));
      } catch (err: unknown) {
        console.error(`[LazyGlobalWidgets] ${name} failed to load:`, err instanceof Error ? err.message : String(err));
        pending.current = pending.current.filter(({ type }) => type !== event.type);
        if (active) setStatus({ state: "failed", event });
      }
    };
    const events = Object.keys(WIDGET_BY_EVENT);
    events.forEach((name) => window.addEventListener(name, open));
    return () => {
      active = false;
      events.forEach((name) => window.removeEventListener(name, open));
    };
  }, []);

  // Children's effects (their own event listeners) run before this one, so replaying here is safe.
  useEffect(() => {
    const names = Object.keys(widgets) as WidgetName[];
    if (names.length === 0) return;
    names.forEach((name) => mounted.current.add(name));
    const isReady = ({ type }: CustomEvent) => mounted.current.has(WIDGET_BY_EVENT[type]);
    const ready = pending.current.filter(isReady);
    pending.current = pending.current.filter((event) => !isReady(event));
    if (pending.current.length === 0) setStatus(IDLE);
    ready.forEach(replay);
  }, [widgets]);

  // The error message goes away on its own; tapping the button again also retries.
  useEffect(() => {
    if (status.state !== "failed") return;
    const timer = setTimeout(() => setStatus(IDLE), FAILED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const { assistant: Assistant, scanner: Scanner, iosGuide: IosGuide, windowsGuide: WindowsGuide } = widgets;
  return (
    <>
      {Assistant && <Assistant />}
      {Scanner && <Scanner variant="dialog-only" />}
      {IosGuide && <IosGuide />}
      {WindowsGuide && <WindowsGuide />}
      {status.state === "loading" && (
        <div role="status" className="widget-loading">
          <span className="widget-loading-spinner" aria-hidden="true" />
          <span className="sr-only">{t("loading")}</span>
        </div>
      )}
      {status.state === "failed" && (
        <div role="alert" className="widget-failed">
          <span>{t("errorTitle")}</span>
          <button type="button" onClick={() => replay(status.event as CustomEvent)}>
            {t("retry")}
          </button>
        </div>
      )}
    </>
  );
}
