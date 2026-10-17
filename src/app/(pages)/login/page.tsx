import { Suspense } from "react";

// Component imports
import Login from "./Login";

// Helper imports
import { getMetadata } from "@/helpers/metadata";

export const metadata = getMetadata({
    overrides: {
        title: {
            default: "Sign in",
            template: "%s - IRMINSUL.GG",
        },
        canonical: "/login",
    },
});

export default function LoginPage() {
    return (
        <Suspense fallback={null}>
            <Login />
        </Suspense>
    );
}
