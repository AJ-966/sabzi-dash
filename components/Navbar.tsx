import { getSession } from "@/lib/authz";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const session = await getSession();
  const sessionUser = session
    ? {
        name: session.user.name ?? session.user.email ?? "Account",
        role: session.user.role,
      }
    : null;

  return <NavbarClient sessionUser={sessionUser} />;
}
