import { getSession } from "@/lib/authz";
import { getCartItemCount } from "@/lib/services/cart";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const session = await getSession();
  const totalItems =
    session?.user.role === "CUSTOMER"
      ? await getCartItemCount(session.user.id)
      : 0;
  const sessionUser = session
    ? {
        name: session.user.name ?? session.user.email ?? "Account",
        role: session.user.role,
      }
    : null;

  return <NavbarClient sessionUser={sessionUser} totalItems={totalItems} />;
}
