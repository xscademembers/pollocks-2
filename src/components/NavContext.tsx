"use client";

import { createContext, useContext } from "react";

type NavContextValue = {
  navigate: (href: string, label: string) => void;
};

const NavContext = createContext<NavContextValue>({
  navigate: () => {},
});

export function NavProvider({
  value,
  children,
}: {
  value: NavContextValue;
  children: React.ReactNode;
}) {
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  return useContext(NavContext);
}
