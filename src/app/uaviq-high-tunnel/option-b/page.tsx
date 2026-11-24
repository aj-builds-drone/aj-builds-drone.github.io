import Link from "next/link";

const destination = "/uaviq-high-tunnel/#option-b";

export const metadata = {
  title: "Custom side-pod design | High-tunnel UAV case study",
  alternates: { canonical: "/uaviq-high-tunnel/" },
  robots: { index: false, follow: true },
};

export default function Alternative() {
  return (
    <div className="studio">
      <meta httpEquiv="refresh" content={`2;url=${destination}`} />
      <h1>Custom side-pod design</h1>
      <Link href={destination} className="inline-link">Read the combined high-tunnel case study</Link>
    </div>
  );
}
