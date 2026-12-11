import { createContext, useContext } from "react";

export type ToastKind = "success" | "info" | "error";
export type ShowToast = (message: string, kind?: ToastKind) => void;

export const ToastContext = createContext<ShowToast>(() => {});

export function useToast(): ShowToast {
  return useContext(ToastContext);
}