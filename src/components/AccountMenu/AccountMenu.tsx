import { signOut } from "next-auth/react";

// Component imports
import Text from "@/components/Text";
import FlexBox from "@/components/FlexBox";
import InfoButton from "@/components/InfoButton";
import AccountDetails from "./AccountDetails";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Stack from "@mui/material/Stack";

// Type imports
import type { Session } from "next-auth";

export default function AccountMenu({
    session,
    isLoggedIn,
}: {
    session: Session | null;
    isLoggedIn: boolean;
}) {
    const theme = useTheme();

    const handleLogin = () => {
        const { pathname, search, hash } = window.location;

        if (pathname !== "/login") {
            const callbackUrl = `${pathname}${search}${hash}`;
            sessionStorage.setItem("authCallbackUrl", callbackUrl);
        }

        window.location.assign("/login");
    };

    const handleLogout = async () => {
        await signOut({
            redirectTo: window.location.href,
        });
    };

    return (
        <Stack spacing={2}>
            <Text weight="highlight">Account</Text>
            {isLoggedIn && session ? (
                <FlexBox spacing={2} sx={{ justifyContent: "space-between" }}>
                    <AccountDetails session={session} />
                    <InfoButton
                        title="Sign out"
                        size="small"
                        color={theme.palette.error.main}
                        onClick={handleLogout}
                    />
                </FlexBox>
            ) : (
                <>
                    <Text variant="subtitle2">
                        You can use all of Irminsul.GG's features without an
                        account. Signing in simply allows you to sync your saved
                        data across devices.
                    </Text>
                    <InfoButton title="Sign in" onClick={handleLogin} />
                </>
            )}
        </Stack>
    );
}
