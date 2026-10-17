"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";

// Component imports
import InfoButton from "@/components/InfoButton";
import Text from "@/components/Text";

// MUI imports
import { createSvgIcon } from "@mui/material/utils";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";

export default function Login() {
    const router = useRouter();
    const { status } = useSession();

    useEffect(() => {
        if (status === "authenticated") {
            router.replace("/");
        }
    }, [status, router]);

    if (status !== "unauthenticated") {
        return null;
    }

    const getCallbackUrl = () => {
        const requested = sessionStorage.getItem("authCallbackUrl");

        if (!requested) return "/";

        try {
            const url = new URL(requested, window.location.origin);

            if (url.origin !== window.location.origin) return "/";
            if (url.pathname === "/login") return "/";

            return `${url.pathname}${url.search}${url.hash}`;
        } catch {
            return "/";
        }
    };

    const handleSignIn = (provider: "google" | "discord") => {
        const callbackUrl = getCallbackUrl();

        sessionStorage.removeItem("authCallbackUrl");

        signIn(provider, {
            redirectTo: callbackUrl,
        });
    };

    return (
        <Container
            maxWidth="xs"
            sx={{ mt: 12, alignItems: "center", textAlign: "center" }}
            disableGutters
        >
            <Stack spacing={4}>
                <Text variant="h5" weight="highlight">
                    Sign into Irminsul.GG
                </Text>
                <Stack spacing={2}>
                    <InfoButton
                        title="Sign in with Google"
                        color="rgb(255, 255, 255)"
                        hoverBackgroundColor="rgb(235, 235, 235)"
                        icons={{ start: GoogleIcon }}
                        onClick={() => handleSignIn("google")}
                        sx={{ width: "100%" }}
                    />
                    <InfoButton
                        title="Sign in with Discord"
                        color="#5662f6"
                        hoverBackgroundColor="#5661f6e0"
                        icons={{ start: DiscordIcon }}
                        onClick={() => handleSignIn("discord")}
                        sx={{ width: "100%" }}
                    />
                </Stack>
                <Text variant="body2">
                    <i>
                        Your saved data is associated with the account you use
                        to sign in.
                        <br />
                        Google and Discord accounts are treated separately.
                    </i>
                </Text>
            </Stack>
        </Container>
    );
}

const GoogleIcon = createSvgIcon(
    <svg
        viewBox="0 0 24 24"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="20"
        height="20"
        fill="currentColor"
        stroke="none"
        aria-hidden="true"
    >
        <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285f4"
        ></path>
        <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34a853"
        ></path>
        <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#fbbc05"
        ></path>
        <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#ea4335"
        ></path>
    </svg>,
    "Google",
);

const DiscordIcon = createSvgIcon(
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 48"
        fill="currentColor"
        aria-hidden="true"
    >
        <path d="M40.575 0C39.9562 1.09866 39.4006 2.2352 38.8954 3.397C34.0967 2.67719 29.2096 2.67719 24.3982 3.397C23.9057 2.2352 23.3374 1.09866 22.7186 0C18.2104 0.770324 13.8157 2.12155 9.64839 4.02841C1.38951 16.2652 -0.845688 28.1863 0.265599 39.9432C5.10222 43.517 10.5197 46.2447 16.2909 47.9874C17.5916 46.2447 18.7407 44.3883 19.7257 42.4562C17.8568 41.7616 16.0509 40.8903 14.3208 39.88C14.7755 39.5517 15.2175 39.2107 15.6468 38.8824C25.7873 43.6559 37.5316 43.6559 47.6847 38.8824C48.1141 39.236 48.5561 39.577 49.0107 39.88C47.2806 40.9029 45.4748 41.7616 43.5931 42.4688C44.5781 44.4009 45.7273 46.2573 47.028 48C52.7991 46.2573 58.2167 43.5422 63.0533 39.9684C64.3666 26.3299 60.8055 14.5099 53.6452 4.04104C49.4905 2.13418 45.0959 0.782952 40.5876 0.0252565L40.575 0ZM21.1401 32.7072C18.0209 32.7072 15.4321 29.8785 15.4321 26.3804C15.4321 22.8824 17.9199 20.041 21.1275 20.041C24.3351 20.041 26.886 22.895 26.8354 26.3804C26.7849 29.8658 24.3224 32.7072 21.1401 32.7072ZM42.1788 32.7072C39.047 32.7072 36.4834 29.8785 36.4834 26.3804C36.4834 22.8824 38.9712 20.041 42.1788 20.041C45.3864 20.041 47.9246 22.895 47.8741 26.3804C47.8236 29.8658 45.3611 32.7072 42.1788 32.7072Z" />
    </svg>,
    "Discord",
);
