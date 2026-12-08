import { useSyncExternalStore } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Returns true only on devices with a fine hover pointer (laptops/desktops),
 * disabling pointer-hover 3D tilt and cursor parallax on touch screens.
 */
export function useCanHover() {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window === "undefined") return () => {};
      const list = window.matchMedia(HOVER_QUERY);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () =>
      typeof window !== "undefined"
        ? window.matchMedia(HOVER_QUERY).matches
        : false,
    () => false
  );
}
