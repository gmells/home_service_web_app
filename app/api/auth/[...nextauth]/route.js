import NextAuth from "next-auth/next";

// Descope sign-in. The project id and access key come from the environment
// (see .env.example); nothing secret is kept in the code.
// The project id is public (it is in every sign-in URL); the default is the
// project this app was built against.
const projectId =
  process.env.DESCOPE_PROJECT_ID || "P2lYsoaBZyLbiCC41yk07nxnG3Fl";

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    {
      id: "descope",
      name: "Descope",
      type: "oauth",
      wellKnown: `https://api.descope.com/${projectId}/.well-known/openid-configuration`,
      authorization: { params: { scope: "openid email profile" } },
      idToken: true,
      clientId: projectId,
      clientSecret: process.env.DESCOPE_ACCESS_KEY,
      checks: ["pkce", "state"],
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
        };
      },
    },
  ],
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
