import { meta } from "@/content/site";
import { ResumeList } from "@/components/sections";

export const metadata = meta("Resume center | Shubham Kanani", "/resume/");
export default function Page() {
  return (
    <div className="wrap page">
      <div className="label">PDF downloads</div>
      <h1>
        Choose a <em>resume.</em>
      </h1>
      <ResumeList />
    </div>
  );
}
