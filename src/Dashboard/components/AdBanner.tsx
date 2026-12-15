import SponsoredCard from "../ads/SponsoredCard";
import type { SponsorBrandId } from "../ads/sponsorBrands";
import type { AdSize } from "../ads/types";

export type AdVariant =
  | "leaderboard"                                                                    
  | "banner"                                                       
  | "billboard"                                                               
  | "inline"                             
  | "card"                                                                
  | "rectangle"                         
  | "sidebar"                                                     
  | "sidebar-grid"                                         
  | "hiring-wall"                                                
  | "hero-tile"                                              
  | "program-sponsor"                                                                   
  | "quiz-pass"                                             
  | "in-grid-horizontal"                                          
  | "progress"                                              
  | "quiz-end";                                                       

export interface AdBannerProps {
                                       
  label?: string;
                               
  title?: string;
                                        
  brand?: SponsorBrandId;
                                          
  tagline?: string;
                                  
  variant?: AdVariant;
                                                 
  width?: string | number;
                                                  
  height?: string | number;
                                  
  className?: string;
                                                        
  showControls?: boolean;
                                
  primaryCtaText?: string;
                                  
  secondaryCtaText?: string;
                                  
  onApply?: () => void;
                                    
  onJoin?: () => void;
}

export default function AdBanner({
  variant = "banner",
  ...props
}: AdBannerProps) {
  const mapVariantToSize = (v: AdVariant): AdSize => {
    switch (v) {
      case "card":
      case "rectangle":
        return "card";
      case "sidebar":
        return "sidebar-widget";
      case "sidebar-grid":
        return "sidebar-grid";
      case "hiring-wall":
        return "hiring-wall";
      case "hero-tile":
        return "hero-tile";
      case "program-sponsor":
        return "program-sponsor";
      case "quiz-pass":
      case "quiz-end":
        return "quiz-pass";
      case "in-grid-horizontal":
        return "in-grid-horizontal";
      case "billboard":
        return "billboard";
      case "inline":
        return "banner-strip";
      case "leaderboard":
      case "banner":
      case "progress":
      default:
        return "leaderboard";
    }
  };

  return <SponsoredCard size={mapVariantToSize(variant)} {...props} />;
}
