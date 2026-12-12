import { meta } from "@/content/site";
import { Contact } from "@/components/sections";

export const metadata = meta("Contact Shubham | Shubham Kanani", "/contact/");
export default function Page() {
  return (
    <>
      <h1 className="sr">Contact Shubham</h1>
      <Contact />
    </>
  );
}
