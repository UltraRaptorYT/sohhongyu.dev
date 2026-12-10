import { permanentRedirect } from "next/navigation";

export default async function FormerProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  permanentRedirect(`/projects?project=${encodeURIComponent(slug)}`);
}
