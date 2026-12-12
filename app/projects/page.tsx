import { meta } from "@/content/site";
import { More } from "@/components/sections";
import Rail from "@/components/ui/product-rail-gallery";
import { Directory } from "@/components/tools";
export const metadata = meta("Project archive | Shubham Kanani", "/projects/");
export default function Page() {
  return (
    <div className="wrap page">
      <div className="label">Interactive gallery</div>
      <h1>
        Project <em>archive.</em>
      </h1>
      <Rail />
      <div className="subhead">
        <h2>All projects</h2>
      </div>
      <Directory />
      <More />
    </div>
  );
}
