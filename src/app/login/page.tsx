import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { AuthFlipClient } from "@/components/AuthFlipClient";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/portal");
  }

  return (
    <>
      <Navbar />
      <AuthFlipClient />
    </>
  );
}
