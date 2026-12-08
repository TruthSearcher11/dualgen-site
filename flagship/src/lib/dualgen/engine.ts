import formulas from "./formulas.json";

export const PLATFORMS = {
  tiktok: {
    label: "TikTok",
    brief:
      "Write a spoken TikTok script of about 20–40 seconds. Add 4–6 short on-screen text lines. End with one comment prompt. The first second has to earn the second.",
  },
  reels: {
    label: "Instagram Reels",
    brief:
      "Write a Reel script of about 20–40 seconds with on-screen text and a caption of 2–4 lines under the video. First frame has to stop the scroll.",
  },
  youtube: {
    label: "YouTube",
    brief:
      "Write either a YouTube Short (30–45 seconds) or a long-form cold open (the first 20–30 seconds of a longer video). Say which one you chose. Promise the payoff early.",
  },
  x: {
    label: "X",
    brief:
      "Write an X post under 250 characters, or a 5-post thread if the idea needs room. Say which one you chose. First line is the hook. No thread-emoji clutter.",
  },
  linkedin: {
    label: "LinkedIn",
    brief:
      "Write a LinkedIn post of about 80–150 words with short paragraphs. Professional does not mean stiff. No “excited to announce” filler.",
  },
} as const;

export const TONES = ["casual", "direct", "witty", "bold", "professional", "warm"] as const;
export const GOALS = ["educate", "sell", "story", "controversy", "list", "before-after"] as const;

export type PlatformId = keyof typeof PLATFORMS;
export type Tone = (typeof TONES)[number];
export type Goal = (typeof GOALS)[number];

export type GeneratorInputs = {
  topic: string;
  audience: string;
  platform: PlatformId;
  tone: Tone;
  goal: Goal | "";
};

export type Pair = {
  hookId: string;
  promptId: string;
  hook: string;
  prompt: string;
  promptTitle: string;
  goal: string;
};

type Formula = { id: string; goals: string[]; text?: string; title?: string; template?: string };

const HOOKS = formulas.hooks as Formula[];
const PROMPTS = formulas.prompts as Formula[];

function trim(s: string) {
  return String(s || "").replace(/\s+/g, " ").trim();
}

function capFirst(s: string) {
  const t = trim(s);
  if (!t) return t;
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(list: T[], rand: () => number) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const x = a[i];
    a[i] = a[j]!;
    a[j] = x!;
  }
  return a;
}

function filterByGoal(list: Formula[], goal: string) {
  if (!goal) return list.slice();
  const hit = list.filter((item) => item.goals.includes(goal));
  return hit.length ? hit : list.slice();
}

function audienceBits(audience: string, topic: string) {
  let a = trim(audience);
  const top = trim(topic).toLowerCase();
  if (a && top && top.includes(a.toLowerCase())) a = "";
  if (!a) {
    return {
      audience_or_you: "you",
      audience_or_you_cap: "You",
      audience_or_people: "people",
      audience_line: "a general creator or small-business audience",
    };
  }
  return {
    audience_or_you: a,
    audience_or_you_cap: capFirst(a),
    audience_or_people: a,
    audience_line: a,
  };
}

function ctxFrom(inputs: GeneratorInputs, hook: string) {
  const platform = PLATFORMS[inputs.platform];
  return {
    topic: trim(inputs.topic),
    tone: inputs.tone,
    platform_label: platform.label,
    platform_brief: platform.brief,
    hook,
    ...audienceBits(inputs.audience, inputs.topic),
  };
}

function fill(template: string, map: Record<string, string>) {
  return template.replace(/\{([a-z0-9_]+)\}/gi, (_, key: string) => map[key] ?? "");
}

function pairFrom(hook: Formula, prompt: Formula, inputs: GeneratorInputs): Pair {
  const first = ctxFrom(inputs, "");
  const hookText = fill(hook.text || "", first);
  const second = ctxFrom(inputs, hookText);
  return {
    hookId: hook.id,
    promptId: prompt.id,
    hook: hookText,
    prompt: fill(prompt.template || "", second),
    promptTitle: prompt.title || "Prompt",
    goal: hook.goals[0] || prompt.goals[0] || inputs.goal || "",
  };
}

export function goalLabel(goal: string) {
  if (goal === "before-after") return "Before / after";
  if (!goal) return "Mixed";
  return capFirst(goal);
}

export function generatePairs(inputs: GeneratorInputs, seed: number, n = 3, recent: string[] = []): Pair[] {
  const rand = mulberry32(seed >>> 0);
  const hooks = shuffled(filterByGoal(HOOKS, inputs.goal), rand);
  const prompts = shuffled(filterByGoal(PROMPTS, inputs.goal), rand);
  const rank = (id: string) => (recent.includes(id) ? 1 : 0);
  hooks.sort((a, b) => rank(a.id) - rank(b.id));
  prompts.sort((a, b) => rank(a.id) - rank(b.id));
  const pairs: Pair[] = [];
  const usedH = new Set<string>();
  const usedP = new Set<string>();
  let i = 0;
  while (pairs.length < n && i < Math.max(hooks.length, prompts.length) + n) {
    let h = hooks[i % hooks.length];
    let p = prompts[i % prompts.length];
    if (!h || !p) break;
    if (usedH.has(h.id) || usedP.has(p.id)) {
      h = hooks.find((x) => !usedH.has(x.id)) || h;
      p = prompts.find((x) => !usedP.has(x.id)) || p;
    }
    if (!usedH.has(h.id) && !usedP.has(p.id)) {
      pairs.push(pairFrom(h, p, inputs));
      usedH.add(h.id);
      usedP.add(p.id);
    }
    i += 1;
    if (i > 80) break;
  }
  return pairs;
}

export function pairsFromSpecs(inputs: GeneratorInputs, specs: { h: string; p: string }[]): Pair[] {
  const out: Pair[] = [];
  for (const spec of specs) {
    const h = HOOKS.find((x) => x.id === spec.h);
    const p = PROMPTS.find((x) => x.id === spec.p);
    if (h && p) out.push(pairFrom(h, p, inputs));
  }
  return out;
}

export function pairsParam(pairs: Pair[]) {
  return pairs.map((x) => `${x.hookId}.${x.promptId}`).join("_");
}

export function parsePairsParam(value: string | null) {
  if (!value) return [];
  return value
    .split("_")
    .map((part) => {
      const [h, p] = part.split(".");
      return h && p ? { h, p } : null;
    })
    .filter((x): x is { h: string; p: string } => Boolean(x));
}

export const FORMULA_COUNTS = { hooks: HOOKS.length, prompts: PROMPTS.length };
