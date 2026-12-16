import Desktop, { type CreateAccountViewProps } from "./desktop";
import Mobile from "./mobile";

export interface CreateAccountSectionProps extends CreateAccountViewProps {
  isMobile: boolean;
}

export default function CreateAccountSection({
  isMobile,
  ...props
}: CreateAccountSectionProps) {
  return isMobile ? <Mobile {...props} /> : <Desktop {...props} />;
}
