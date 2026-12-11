import { redirect } from "next/navigation";

// Retire the legacy demo offering; current product inquiries use Contact.
export default function RequestDemoPage() {
  redirect("/contact");
}
