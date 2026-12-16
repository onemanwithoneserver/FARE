import Desktop, { type SelectProfileViewProps } from "./desktop";
import Mobile from "./mobile";

export interface SelectProfileSectionProps extends SelectProfileViewProps {
  isMobile: boolean;
}

export default function SelectProfileSection({
  isMobile,
  ...props
}: SelectProfileSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
