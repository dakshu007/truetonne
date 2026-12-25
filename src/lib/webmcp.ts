/**
 * WebMCP lets AI agents in the browser use a form as a tool.
 * Browsers without it simply ignore these attributes.
 */
export const tool = (name: string, description: string, auto = false) =>
  ({
    toolname: name,
    tooldescription: description,
    ...(auto ? { toolautosubmit: "" } : {}),
  }) as Record<string, string>;

export const param = (description: string) => ({ toolparamdescription: description }) as Record<string, string>;

type AgentSubmit = SubmitEvent & {
  agentInvoked?: boolean;
  respondWith?: (answer: Promise<unknown>) => void;
};

/** Hands the answer back when an agent, not a person, sent the form. */
export function answerAgent(event: SubmitEvent, answer: string | Promise<string>) {
  const sent = event as AgentSubmit;
  if (sent.agentInvoked) sent.respondWith?.(Promise.resolve(answer));
}
