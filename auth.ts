import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validators";

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse({
          email: credentials.email,
          password: credentials.password,
        });
        if (!parsed.success) return null;

        const admin = await prisma.admin.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            username: true,
            email: true,
            passwordHash: true,
            role: true,
          },
        });

        if (admin && (await bcrypt.compare(parsed.data.password, admin.passwordHash))) {
          return {
            id: admin.id,
            name: admin.username,
            email: admin.email,
            role: admin.role,
          };
        }

        const rider = await prisma.rider.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true,
            role: true,
          },
        });

        if (rider && (await bcrypt.compare(parsed.data.password, rider.passwordHash))) {
          return {
            id: rider.id,
            name: rider.name,
            email: rider.email,
            role: rider.role,
          };
        }

        const customer = await prisma.customer.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true,
            role: true,
          },
        });

        if (
          customer &&
          (await bcrypt.compare(parsed.data.password, customer.passwordHash))
        ) {
          return {
            id: customer.id,
            name: customer.name,
            email: customer.email,
            role: customer.role,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        if (typeof token.id === "string") session.user.id = token.id;
        if (
          token.role === "ADMIN" ||
          token.role === "CUSTOMER" ||
          token.role === "RIDER"
        ) {
          session.user.role = token.role;
        }
      }
      return session;
    },
  },
});
