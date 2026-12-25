import type { PageConfig } from "next";
import { Seo } from "@/components/Seo";
import { Shell } from "@/components/Shell";
import { Cost } from "@/components/sections/Cost";
import { Covered } from "@/components/sections/Covered";
import { Dates } from "@/components/sections/Dates";
import { Gap } from "@/components/sections/Gap";
import { Hero } from "@/components/sections/Hero";
import { How } from "@/components/sections/How";
import { Price } from "@/components/sections/Price";
import { Questions } from "@/components/sections/Questions";
import { Start } from "@/components/sections/Start";

/**
 * Pages in this folder are plain HTML. They ship without the Next.js runtime, because on a
 * mid-range phone that runtime alone costs about six points of speed score. The small script
 * in src/client does everything these pages need.
 */
export const config: PageConfig = { unstable_runtimeJS: false };

export default function Home() {
  return (
    <Shell>
      <Seo schema />
      <Hero />
      <Gap />
      <How />
      <Cost />
      <Dates />
      <Covered />
      <Price />
      <Questions />
      <Start />
    </Shell>
  );
}
