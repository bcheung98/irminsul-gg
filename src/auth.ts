import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Discord from "next-auth/providers/discord";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Google,
        Discord({
            issuer: "https://discord.com",
        }),
    ],
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/login",
    },
    callbacks: {
        jwt({ token, account }) {
            if (account) {
                token.userId = `${account.provider}:${account.providerAccountId}`;
            }

            return token;
        },
        session({ session, token }) {
            if (session.user && typeof token.userId === "string") {
                session.user.id = token.userId;
            }

            return session;
        },
    },
});
