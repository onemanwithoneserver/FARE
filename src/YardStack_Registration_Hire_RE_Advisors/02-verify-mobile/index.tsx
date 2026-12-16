import Desktop, { type VerifyMobileViewProps } from "./desktop";
import Mobile from "./mobile";

export interface VerifyMobileSectionProps extends VerifyMobileViewProps {
  isMobile: boolean;
}

export default function VerifyMobileSection({
  isMobile,
  ...props
}: VerifyMobileSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
