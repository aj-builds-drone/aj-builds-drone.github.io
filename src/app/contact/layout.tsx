import { portfolioMetadata } from "@/lib/portfolioMetadata";

export const metadata = portfolioMetadata(
  "Project inquiries",
  "Contact Ajaya Dahal to discuss a paid UAV design consultation or a scoped engineering contract.",
  "/contact/",
  "/og-contact.jpg",
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
