import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    title: "AI Operations Console",
    summary:
      "Built a multi-agent dashboard that cut support resolution time by 41%.",
  },
  {
    title: "Realtime Commerce Personalization",
    summary:
      "Shipped predictive recommendations that improved conversion by 18%.",
  },
  {
    title: "Fintech Risk Analytics",
    summary:
      "Designed a risk scoring engine with transparent model explanations for compliance.",
  },
];

export function ProjectGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <Card
          key={project.title}
          className="border-white/10 bg-white/5 py-0 backdrop-blur"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">{project.title}</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pb-4">
            <CardDescription>{project.summary}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
