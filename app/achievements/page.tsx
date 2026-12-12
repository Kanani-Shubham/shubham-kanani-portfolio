import { meta } from "@/content/site";
import { Achievements } from "@/components/sections";

export const metadata = meta(
  "Research and achievements | Shubham Kanani",
  "/achievements/",
);
export default function Page() {
  return (
    <div className="wrap page">
      <h1>
        Research and <em>achievements.</em>
      </h1>
      <Achievements />
    </div>
  );
}
