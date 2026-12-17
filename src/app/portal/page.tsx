import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PortalClient } from "@/components/PortalClient";
import { getCurrentUser } from "@/lib/auth";
import { readInquiries } from "@/lib/inquiries";
import { siteConfig } from "@/data/site";

export default async function PortalPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const allInquiries = await readInquiries();
  const isOwner = user.email.toLowerCase() === siteConfig.contact.email.toLowerCase();
  const inquiries = isOwner
    ? allInquiries
    : allInquiries.filter((i) => i.email.toLowerCase() === user.email.toLowerCase());

  return (
    <>
      <Navbar />
      <PortalClient user={user} isOwner={isOwner} inquiries={inquiries} />
    </>
  );
}
