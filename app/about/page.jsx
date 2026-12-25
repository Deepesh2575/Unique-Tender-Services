import SiteLayout from "../../components/site-layout";
import { AboutPage } from "../../components/site-pages";

export const metadata = {
  title: "About Us | Unique Tender Services",
  description:
    "Learn about Unique Tender Services and our tender consultation approach.",
};

export default function Page() {
  return (
    <SiteLayout>
      <AboutPage />
    </SiteLayout>
  );
}
