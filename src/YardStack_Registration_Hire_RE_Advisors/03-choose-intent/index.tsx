import Desktop, { type ChooseIntentViewProps } from "./desktop";
import Mobile from "./mobile";

export interface ChooseIntentSectionProps extends ChooseIntentViewProps {
  isMobile: boolean;
}

export default function ChooseIntentSection({
  isMobile,
  ...props
}: ChooseIntentSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
