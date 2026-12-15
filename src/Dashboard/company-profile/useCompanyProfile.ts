import { useState, useEffect } from "react";
import {
  openCompanyProfile as commonOpenCompanyProfile,
  openCompanyProfileInWindow,
  buildCompanyProfileUrl,
  dispatchOpenCompanyProfile as commonDispatchOpenCompanyProfile,
  COMPANY_PROFILE_PATH,
  type CompanyProfileRouteOptions,
} from "./router";

export type { CompanyProfileRouteOptions };
export {
  openCompanyProfileInWindow,
  buildCompanyProfileUrl,
  COMPANY_PROFILE_PATH,
};

export interface CompanyProfileViewState {
  isOpen: boolean;
  companyName?: string;
}

   
                                                            
                                                                                         
   
export const dispatchOpenCompanyProfile = commonDispatchOpenCompanyProfile;

   
                                                                                  
                                                                      
   
export function useCompanyProfile(enabled = true) {
  const [state, setState] = useState<CompanyProfileViewState>({
    isOpen: false,
    companyName: undefined,
  });

  useEffect(() => {
    if (!enabled) return;

    const handleOpen = (e: Event) => {
      const custom = e as CustomEvent<{ companyName?: string }>;
      setState({
        isOpen: true,
        companyName: custom.detail?.companyName,
      });
    };

    const handleAdAction = (e: Event) => {
      const custom = e as CustomEvent<{ action?: "apply" | "join"; title?: string }>;
      if (custom.detail?.action === "join") {
        setState({
          isOpen: true,
          companyName: custom.detail?.title,
        });
      }
    };

    window.addEventListener("open-fare-company-profile", handleOpen);
    window.addEventListener("open-fare-ad-action", handleAdAction);
    return () => {
      window.removeEventListener("open-fare-company-profile", handleOpen);
      window.removeEventListener("open-fare-ad-action", handleAdAction);
    };
  }, [enabled]);

  const openCompanyProfile = (companyName?: string) => {
    commonOpenCompanyProfile(companyName, { inWindow: true });
    setState({ isOpen: true, companyName });
  };

  const closeCompanyProfile = () =>
    setState({ isOpen: false, companyName: undefined });

  return {
    companyProfileState: state,
    openCompanyProfile,
    closeCompanyProfile,
  };
}
