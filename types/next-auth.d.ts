// /next-auth.d.ts (ou /types/next-auth.d.ts)

import { UserRole } from "@prisma/client"; // Importe seu Enum do Prisma
import NextAuth, { type DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

/**
 * Estende o tipo JWT padrão para incluir suas propriedades customizadas.
 */
declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole | null;
    onboardingCompleted?: boolean | null;
  }
}

/**
 * Estende o tipo Session padrão.
 */
declare module "next-auth" {
  /**
   * O objeto 'session.user' agora terá as propriedades customizadas.
   */
  interface Session {
    user: {
      role?: UserRole | null;
      onboardingCompleted?: boolean | null;
    } & DefaultSession["user"]; // Mantém as propriedades padrão (name, email, image)
  }

  /**
   * Estende o tipo User padrão.
   * Este é o tipo do objeto 'user' passado para o callback 'jwt'.
   */
  interface User {
    role?: UserRole | null;
    onboardingCompleted?: boolean | null;
  }
}