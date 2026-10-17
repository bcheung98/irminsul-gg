import "./globals.css";
import Script from "next/script";
import { SessionProvider } from "next-auth/react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import MainLayout from "@/layouts/MainLayout";
import { getMetadata } from "@/helpers/metadata";

export const metadata = getMetadata({
    overrides: { twitter: { card: "summary_large_image" } },
});

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <InitColorSchemeScript attribute="class" defaultMode="dark" />
                <AppRouterCacheProvider>
                    <SessionProvider>
                        <main>
                            <MainLayout>{children}</MainLayout>
                        </main>
                    </SessionProvider>
                </AppRouterCacheProvider>
                {/* Cloudflare Web Analytics */}
                {process.env.NODE_ENV === "production" && (
                    <Script
                        defer
                        src="https://static.cloudflareinsights.com/beacon.min.js"
                        data-cf-beacon='{"token": "209a87cfdab648b8974689a97c88dfb5"}'
                    />
                )}
            </body>
        </html>
    );
}
