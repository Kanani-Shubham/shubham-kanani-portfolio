import { meta } from "@/content/site";
import { About } from "@/components/sections";

export const metadata = meta("About Shubham | Shubham Kanani", "/about/");
export default function Page() {
  return (
    <>
      <h1 className="sr">About Shubham</h1>
      <About />
    </>
  );
}
