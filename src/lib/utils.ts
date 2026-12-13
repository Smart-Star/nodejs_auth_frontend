export { cn } from "cn";
import { format, isValid } from "date-fns";

export function formatDateTime(date: string): string {
  return format(new Date(date), "dd/MM/yyyy");
  // return format(new Date(date), "dd/MM/yyyy, h:mmaaa");
}

export function formatLongDate(date: string): string {
  const parsed = new Date(date);
  return isValid(parsed) ? format(parsed, "d MMMM, yyyy") : "";
}

// format raw paths nicely if not in nav_links
export function formatPathToTitle(pathname: string): string {
  // grab last part of the path (/user-settings -> user-settings)
  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments.at(-1);

  if (!lastSegment) return "Dashboard";

  // replace hyphens and underscores with spaces
  const spacedText = lastSegment.replace(/[-_]/g, " ");

  // capitalize the first letter of each word
  return spacedText.replace(/\b\w/g, (char) => char.toUpperCase());
}
