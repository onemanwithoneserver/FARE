import Desktop, { type CompleteDetailsViewProps } from "./desktop";
import Mobile from "./mobile";

export interface CompleteDetailsSectionProps extends CompleteDetailsViewProps {
  isMobile: boolean;
}

export default function CompleteDetailsSection({
  isMobile,
  ...props
}: CompleteDetailsSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
