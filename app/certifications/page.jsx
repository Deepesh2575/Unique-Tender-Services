import SiteLayout from "../../components/site-layout";
import { CertificationsPage } from "../../components/site-pages";

export const metadata = {
  title: "Certification Services | Unique Tender Services",
  description:
    "Explore ISO, Udyam, trademark, Startup, DSC, CE, and EN certification services.",
};

export default function Page() {
  return (
    <SiteLayout>
      <CertificationsPage />
    </SiteLayout>
  );
}
