import SiteLayout from "../../components/site-layout";
import { ServicesPage } from "../../components/site-pages";

export const metadata = {
  title: "Services | Unique Tender Services",
  description:
    "GeM registration, tender information, bid management, catalogue, vendor assessment, and web development services.",
};

export default function Page() {
  return (
    <SiteLayout>
      <ServicesPage />
    </SiteLayout>
  );
}
