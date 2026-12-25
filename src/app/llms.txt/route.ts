import { llmsShort } from "@/content/llms";

export const dynamic = "force-static";

export const GET = () =>
  new Response(llmsShort(), { headers: { "content-type": "text/plain; charset=utf-8" } });
