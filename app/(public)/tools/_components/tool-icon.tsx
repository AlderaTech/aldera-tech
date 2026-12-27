import {
  Briefcase,
  Calculator,
  Code2,
  Eraser,
  FileText,
  Globe,
  ImageDown,
  PenTool,
  QrCode,
  Scale,
  Stamp,
} from "lucide-react";
import type { ToolIconName } from "../_data/tools-registry";

export function ToolIcon({
  name,
  className,
}: {
  name: ToolIconName;
  className?: string;
}) {
  switch (name) {
    case "calculator":
      return <Calculator className={className} aria-hidden="true" />;
    case "fileText":
      return <FileText className={className} aria-hidden="true" />;
    case "qrCode":
      return <QrCode className={className} aria-hidden="true" />;
    case "eraser":
      return <Eraser className={className} aria-hidden="true" />;
    case "imageDown":
      return <ImageDown className={className} aria-hidden="true" />;
    case "stamp":
      return <Stamp className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "scale":
      return <Scale className={className} aria-hidden="true" />;
    case "penTool":
      return <PenTool className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "code2":
      return <Code2 className={className} aria-hidden="true" />;
  }
}
