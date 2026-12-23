import type { ComponentType } from "react";

/**
 * Site-wide dialogs that are downloaded only when someone opens them. Any component opens one with
 * its window event (`new CustomEvent("open-ai-ticket-scanner")`); components/LazyGlobalWidgets
 * loads the dialog and passes the event on to it.
 */
const WIDGET_LOADERS = {
  assistant: async (): Promise<ComponentType> => (await import("@/components/AiVoiceAssistantModal")).default,
  scanner: async (): Promise<ComponentType<{ variant?: "dialog-only" }>> => (await import("@/components/AiTicketScanner")).default,
  iosGuide: async (): Promise<ComponentType> => (await import("@/components/IosInstallGuideModal")).default,
  windowsGuide: async (): Promise<ComponentType> => (await import("@/components/WindowsInstallGuideModal")).default,
} as const;

export type WidgetName = keyof typeof WIDGET_LOADERS;

/** The window events each dialog listens for (see its addEventListener). */
export const WIDGET_BY_EVENT: Readonly<Record<string, WidgetName>> = {
  "open-ai-voice-assistant": "assistant",
  "open-ai-ticket-scanner": "scanner",
  "open-barcode-scanner": "scanner",
  "open-ios-install-guide": "iosGuide",
  "open-windows-install-guide": "windowsGuide",
};

/** Every dialog renders without required props; `variant` is only read by the scanner. */
export const loadWidget = (name: WidgetName): Promise<ComponentType<{ variant?: "dialog-only" }>> => WIDGET_LOADERS[name]();

/** Starts the download when a finger touches the button, a moment before the tap itself. */
export const warmWidget = (name: WidgetName): void => {
  loadWidget(name).catch((err: unknown) => {
    // The tap that follows tries again and tells the visitor if that fails too.
    console.warn(`[globalWidgets] ${name} preload failed:`, err instanceof Error ? err.message : String(err));
  });
};
