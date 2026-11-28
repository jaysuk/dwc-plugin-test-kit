// Stub for `@/stores/ui`.
import { dwc } from "../state";

export enum LogLevel {
	success = "success",
	info = "info",
	primary = "primary",
	warning = "warning",
	error = "error",
}

export function useUiStore() {
	return {
		// DWC 3.7.1 builds uiFrozen from the two flags below; setUiFrozen() still freezes everything on its own.
		get uiFrozen() { return dwc.uiFrozen || dwc.uiDisconnected || dwc.uiFrozenByHold; },
		get uiDisconnected() { return dwc.uiDisconnected; },
		get uiFrozenByHold() { return dwc.uiFrozenByHold; },
		makeNotification(type: string, title: string, message: string | null = null): string {
			dwc.notifications.push({ type, title, message });
			return "notification-id";
		},
		log(type: string, title: string, message: string | null = null): string {
			dwc.notifications.push({ type, title, message });
			return "log-id";
		},
		logCode() { /* no-op */ },
	};
}
