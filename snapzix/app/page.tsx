import { redirect } from "next/navigation";

// Root route → redirect to OB-01 Splash / Welcome
export default function RootPage() {
  redirect("/onboarding");
}
