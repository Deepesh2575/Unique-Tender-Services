import SiteLayout from "../../components/site-layout";
import { ContactPage } from "../../components/site-pages";

export const metadata = {
  title: "Contact | Unique Tender Services",
  description:
    "Contact Unique Tender Services in Bhilai for tender consultation and procurement support.",
};

export default function Page() {
  return (
    <SiteLayout>
      <ContactPage />
    </SiteLayout>
  );
}
