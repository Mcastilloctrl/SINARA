export type SceneName = "studio" | "therapy" | "garden" | "sensory" | "hall" | "movement";

const sceneColors: Record<SceneName, { wall: string; shade: string; accent: string }> = {
  studio: { wall: "#f4e8d5", shade: "#dfd3bd", accent: "#c66f47" },
  therapy: { wall: "#eee1cc", shade: "#d9cbb4", accent: "#72775a" },
  garden: { wall: "#e8e5d1", shade: "#cbd1bd", accent: "#c66f47" },
  sensory: { wall: "#f4e9d8", shade: "#d7ceb8", accent: "#858365" },
  hall: { wall: "#efe6d5", shade: "#d8cbb5", accent: "#c66f47" },
  movement: { wall: "#e7e3d1", shade: "#c8cbb5", accent: "#c66f47" },
};

export function Artwork({ scene, className = "" }: { scene: SceneName; className?: string }) {
  const colors = sceneColors[scene];
  const gradientId = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 800 760" role="img" aria-label="Ilustración conceptual de un espacio interior cálido y accesible">
      <defs>
        <linearGradient id={`wall-${gradientId}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={colors.wall} />
          <stop offset="1" stopColor="#faf4e9" />
        </linearGradient>
        <linearGradient id={`floor-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={colors.shade} />
          <stop offset="1" stopColor="#eae1d1" />
        </linearGradient>
      </defs>
      <rect width="800" height="760" fill={`url(#wall-${gradientId})`} />
      <path d="M0 588 800 536v224H0V588Z" fill={`url(#floor-${gradientId})`} />
      <path d="M0 586 800 534" stroke="#aea88f" strokeWidth="2" opacity=".5" />
      <path d="M40 60h720v500L40 604V60Z" fill="#fbf7ef" opacity=".42" />
      <path d="M72 120h248v295H72z" fill="#f7f1e5" stroke="#72775a" strokeWidth="8" />
      <path d="M103 151h186v228H103z" fill="#d7dfd3" />
      <path d="M103 287c45-56 91-56 186-1v93H103v-92Z" fill="#c1c9b5" />
      <path d="M103 329c63-47 103-35 186 8v42H103z" fill="#e2d9c2" />
      <path d="M196 151v228M103 265h186" stroke="#faf4e8" strokeWidth="8" />
      <path d="M465 92h244v369H465z" fill="#ebe3d2" />
      <path d="M500 128h174v268H500z" fill="#f8f1e4" />
      <path d="M531 373V219c0-43 27-77 56-77s56 34 56 77v154" fill="#e3c9a7" />
      <path d="M556 373V223c0-24 13-44 31-44s31 20 31 44v150" fill="#cad3c5" />
      <path d="M453 470c43-37 91-36 137 0 40 30 80 26 130-3v47c-53 29-98 29-148-2-45-29-77-25-119 3v-45Z" fill={colors.accent} opacity=".86" />
      <path d="M66 594c170-48 303-46 441 1 99 34 192 35 293 0" stroke="#c46d48" strokeWidth="2" fill="none" opacity=".66" />
      <path d="M115 630c126-38 222-34 333 7 113 42 215 39 316 1" stroke="#71775a" strokeWidth="2" fill="none" opacity=".75" />
      <g transform="translate(580 469)">
        <path d="M54 93V18" stroke="#657052" strokeWidth="6" strokeLinecap="round" />
        <path d="M54 62C25 58 12 39 17 19c22 1 35 15 37 43ZM56 51c4-25 18-38 39-39 4 22-9 38-39 45" fill="#9ba482" stroke="#657052" strokeWidth="2" />
        <path d="M28 94h55l-7 36H35l-7-36Z" fill="#b86b4a" />
        <path d="M23 94h65" stroke="#914e39" strokeWidth="3" />
      </g>
      <g fill="#4e5234">
        <circle cx="386" cy="93" r="9" />
        <circle cx="420" cy="119" r="6" fill="#c66f47" />
        <circle cx="381" cy="150" r="5" fill="#c66f47" />
      </g>
      <path d="M386 93c-10 20 19 20 34 26 20 8 8 27-39 31" fill="none" stroke="#bc6b48" strokeWidth="2" />
      <path d="M386 93c-2 33 17 44 34 26" fill="none" stroke="#71775a" strokeWidth="1.6" />
    </svg>
  );
}
import { useId } from "react";
