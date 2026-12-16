import Desktop, { type WorkspacePreviewViewProps } from "./desktop";
import Mobile from "./mobile";

export interface WorkspacePreviewSectionProps extends WorkspacePreviewViewProps {
  isMobile: boolean;
}

export default function WorkspacePreviewSection({
  isMobile,
  ...props
}: WorkspacePreviewSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
