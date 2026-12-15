import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { useLanguage } from "../../context/LanguageContext";
import { GoldBar } from "../../Practice/ui";
import { FARE_LINKS } from "../shared/types";
import { ClosingQaIllustrationSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <section
      aria-label={data.headline}
      className="w-full pt-12 pb-0 px-5 text-white relative overflow-hidden font-['Outfit']"
      style={{
        background:
          "linear-gradient(155deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
      }}
    >
      <div className="relative z-10">
        <h2
          className={`font-black text-white tracking-[-0.025em] ${
            language === "te"
              ? "text-[1.7rem] leading-[1.32]"
              : "text-[1.95rem] leading-[1.1]"
          }`}
        >
          {data.headline}
        </h2>
        <div className="mt-3 mb-3.5">
          <GoldBar center={false} mobile />
        </div>
        <p className="text-[15.5px] font-medium text-[#CBD5E1] leading-relaxed">
          {data.subtitle}
        </p>

        <div className="mt-6">
          <a
            href={FARE_LINKS.quiz}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] font-extrabold text-[15.5px] text-[#0B1D3A] shadow-[0_10px_24px_-6px_rgba(201,154,46,0.5)]"
            style={{
              background:
                "linear-gradient(135deg, #E4C46A 0%, #D5AA45 55%, #C99A2E 100%)",
            }}
          >
            <span>{data.ctaLabel}</span>
            <ArrowForwardRoundedIcon sx={{ fontSize: 19 }} />
          </a>
        </div>

        {/* Stacked Speech Bubbles + Illustration */}
        <div className="mt-8 flex flex-col gap-2.5">
          <div className="self-start max-w-[82%] bg-white text-[#0B1D3A] rounded-[12px] rounded-bl-[3px] px-3.5 py-2.5 font-bold text-[14px] leading-snug shadow-md">
            {data.questionBubble}
          </div>
          <div className="self-end max-w-[84%] bg-[#E4C46A] text-[#0B1D3A] rounded-[12px] rounded-br-[3px] px-3.5 py-2.5 font-extrabold text-[14px] leading-snug shadow-md flex items-start gap-1.5">
            <VerifiedRoundedIcon sx={{ fontSize: 17, marginTop: "1px" }} />
            <span>{data.answerBubble}</span>
          </div>
        </div>

        <div className="w-full max-w-[360px] mx-auto mt-3">
          <ClosingQaIllustrationSvg className="w-full h-auto block" />
        </div>
      </div>
    </section>
  );
}
