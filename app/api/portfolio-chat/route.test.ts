import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "./route";

test("the chat grounds named projects and follow-ups in the public archive", async (t) => {
  const originalProvider = process.env.PORTFOLIO_CHAT_PROVIDER;
  const originalKey = process.env.OPENAI_API_KEY;
  const originalFetch = globalThis.fetch;
  process.env.PORTFOLIO_CHAT_PROVIDER = "openai";
  process.env.OPENAI_API_KEY = "test";
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (originalProvider === undefined) delete process.env.PORTFOLIO_CHAT_PROVIDER;
    else process.env.PORTFOLIO_CHAT_PROVIDER = originalProvider;
    if (originalKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = originalKey;
  });

  type ProjectNotes = { name: string; description: string; github?: string; website?: string };
  let focus: ProjectNotes[] | undefined;
  globalThis.fetch = async (_url, init) => {
    const { instructions } = JSON.parse(String(init?.body));
    const notes = JSON.parse(instructions.split("Portfolio notes:\n")[1]);
    focus = notes.referencedProjects;
    const project = [...(focus ?? []), ...notes.projects].find((entry: ProjectNotes) => entry.name === "HouseCut");
    const delta = project?.description ?? "I don't have any information about HouseCut in my notes.";
    return new Response(`data: ${JSON.stringify({ type: "response.output_text.delta", delta })}\n\n`);
  };

  async function ask(question: string, history: { role: string; text: string }[] = []) {
    const response = await POST(new Request("http://localhost/api/portfolio-chat", {
      method: "POST",
      body: JSON.stringify({ question, history }),
    }));
    assert.equal(response.status, 200);
    return response.text();
  }

  assert.match(await ask("What is HouseCut?"), /AI video editor/);
  assert.deepEqual(focus?.map((project) => project.name), ["HouseCut"]);
  assert.equal(focus?.[0].github, undefined);
  assert.equal(focus?.[0].website, undefined);

  await ask("How does it work?", [{ role: "you", text: "What is HouseCut?" }]);
  assert.deepEqual(focus?.map((project) => project.name), ["HouseCut"]);

  await ask("How does it work?", [
    { role: "you", text: "Show me a project." },
    { role: "hong", text: "Check out HouseCut." },
  ]);
  assert.deepEqual(focus?.map((project) => project.name), ["HouseCut"]);

  await ask("Tell me about shape up", [{ role: "you", text: "What is HouseCut?" }]);
  assert.deepEqual(focus?.map((project) => project.name), ["Shape Up!"]);
});
