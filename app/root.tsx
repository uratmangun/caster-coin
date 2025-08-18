import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import type { LinksFunction, MetaFunction } from "@remix-run/cloudflare";
import { PrivyProvider } from "@privy-io/react-auth";
import { FarcasterSDK } from "./components/FarcasterSDK";
import { META_CONFIG } from "~/meta-config";

import "./tailwind.css";

export const meta: MetaFunction = () => {
  return [
    { title: META_CONFIG.title || "Caster Coin" },
    { name: "description", content: META_CONFIG.description || "Farcaster Mini App" },
    { name: "fc:miniapp", content: JSON.stringify(META_CONFIG.farcasterMiniapp) },
  ];
};

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <FarcasterSDK />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const appId = import.meta.env.VITE_PRIVY_APP_ID;
  const clientId = import.meta.env.VITE_PRIVY_CLIENT_ID;
  
  if (!appId) {
    console.error("VITE_PRIVY_APP_ID is not set in environment variables");
    return <div>Missing Privy configuration</div>;
  }

  return (
    <PrivyProvider
      appId={appId}
      clientId={clientId}
      config={{
        loginMethods: ['email', 'wallet'],
        embeddedWallets: {
          ethereum: {
            createOnLogin: 'users-without-wallets'
          }
        },
        appearance: {
          theme: 'light',
          accentColor: '#0ea5e9',
          logo: 'https://your-logo-url.com/logo.png'
        }
      }}
    >
      <Outlet />
    </PrivyProvider>
  );
}
