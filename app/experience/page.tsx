import { meta } from "@/content/site";
import { History } from "@/components/sections";

export const metadata = meta(
  "Experience and education | Shubham Kanani",
  "/experience/",
);
export default function Page() {
  return (
    <>
      <h1 className="sr">Experience and education</h1>
      <History />
    </>
  );
}
