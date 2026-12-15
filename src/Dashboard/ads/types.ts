import type { SponsorBrandId } from "./sponsorBrands";

export type AdSize =
  | "card"                                                          
  | "leaderboard"                                                               
  | "billboard"                                                        
  | "banner-strip"                                        
  | "sidebar-tower"                                  
  | "sidebar-widget"                                                          
  | "sidebar-grid"                                   
  | "hiring-wall"                                                     
  | "hero-tile"                                                      
  | "program-sponsor"                                                             
  | "quiz-pass"                                       
  | "in-grid-horizontal"                                                   
  | "square"                                       
  | "compact-badge";                                         

export interface SponsoredCardProps {
                                  
  size?: AdSize;
                                        
  brand?: SponsorBrandId;
                                                                   
  width?: string | number;
                                            
  height?: string | number;
                                                                
  label?: string;
                          
  title?: string;
                                          
  tagline?: string;
                                        
  className?: string;
                                                        
  showControls?: boolean;
                                
  primaryCtaText?: string;
                                  
  secondaryCtaText?: string;
                                  
  onApply?: () => void;
                                    
  onJoin?: () => void;
                                              
  align?: "center" | "between" | "start" | "end";
}
