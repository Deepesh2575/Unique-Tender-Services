import "./globals.css";

export const metadata = {
  title: "Unique Tender Services | GeM & Tender Consultancy",
  description:
    "Practical GeM, tender discovery, bid preparation and compliance support for businesses in Bhilai, Chhattisgarh.",
  applicationName: "Unique Tender Services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
