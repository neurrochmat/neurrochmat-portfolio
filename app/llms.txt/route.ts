import { author, projects, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${author.name}`,
    "",
    `> ${author.summary}`,
    "",
    "## Portfolio",
    `- [About](${siteUrl}/about): Background, Politeknik Negeri Semarang Cum Laude record, engineering principles, and skills.`,
    `- [Experience](${siteUrl}/experience): Enterprise ERP & Kubernetes engineering, PT Citiasia International internship, automation, and certifications.`,
    `- [Contact](${siteUrl}/contact): Hiring, project enquiries, and arranging a call.`,
    `- [Components](${siteUrl}/components): Interactive React component showcase with responsive viewport previews and code.`,
    "",
    "## Project case studies",
    ...projects.map(
      (project) =>
        `- [${project.title}](${siteUrl}/projects/${project.slug}): ${project.seoDescription}`
    ),
    "",
    "## Scope",
    "Case studies distinguish shipped production features from academic or prototype builds without exposing private infrastructure credentials or internal network addresses.",
    "",
  ].join("\n");
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
