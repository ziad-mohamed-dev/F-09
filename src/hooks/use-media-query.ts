"use client";

import { useCallback, useSyncExternalStore } from "react";

const subscribe = (query: string, onStoreChange: () => void) => {
	const mediaQuery = window.matchMedia(query);
	mediaQuery.addEventListener("change", onStoreChange);
	return () => mediaQuery.removeEventListener("change", onStoreChange);
};

export const useMediaQuery = (query: string) => {
	const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
	return useSyncExternalStore(
		(onStoreChange) => subscribe(query, onStoreChange),
		getSnapshot,
		() => false,
	);
};
