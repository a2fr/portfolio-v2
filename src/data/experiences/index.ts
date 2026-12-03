import type { DockAppId } from "@/components/room/desktopArt";
import { alten } from "./alten";
import { edf } from "./edf";
import { groupeFd } from "./groupe-fd";
import { piloteat } from "./piloteat";
import type { Experience } from "./types";

export type { ArchitectureLayer, CaseStudyCopy, Decision, Experience, ExperienceCopy } from "./types";

/** What each dock app's window says. One file per experience: writing a case study never touches the window's code. */
export const experiences: Record<DockAppId, Experience> = { alten, edf, "groupe-fd": groupeFd, piloteat };
