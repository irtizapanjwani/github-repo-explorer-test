import Table, { Issue } from "./components/table";
import issuesData from "./constants/issues.json";

/**
 * Home page component that displays the issues table
 * Renamed from generic "Home" to be more descriptive of its purpose
 */
export default function IssuesPage() {
  // Type assertion moved to a more descriptive variable name for clarity
  const issuesList: Issue[] = issuesData as Issue[];
  
  return <Table issues={issuesList} />;
}
