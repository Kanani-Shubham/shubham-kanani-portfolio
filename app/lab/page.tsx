import { meta } from "@/content/site";

import Lab from "@/components/ui/cold-email-crowd-hero";
export const metadata = meta("Engineering lab | Shubham Kanani", "/lab/");
export default function Page() {
  return (
    <>
      <h1 className="sr">Engineering lab</h1>
      <Lab />
    </>
  );
}
