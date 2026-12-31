"use client"; // Ensures it's a Client Component

import CartAuthSync from "@/components/CartAuthSync";
import { store } from "@/redux/store";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { Provider } from "react-redux";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <SessionProvider refetchInterval={1100} refetchOnWindowFocus>
        <CartAuthSync />
        {children}
      </SessionProvider>
    </Provider>
  );
}
