import {
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Cloud,
  PenTool,
  BarChart3,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { ServiceDetail } from "@/config/services";

interface ServiceIconProps {
  name: ServiceDetail["iconName"];
  className?: string;
}

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: ServiceIconProps) {
  switch (name) {
    case "code":
      return <Code2 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "brain":
      return <BrainCircuit className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "palette":
      return <PenTool className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
