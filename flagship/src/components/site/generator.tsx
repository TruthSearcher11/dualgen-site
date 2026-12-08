import { useEffect, useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  GOALS,
  PLATFORMS,
  TONES,
  FORMULA_COUNTS,
  generatePairs,
  goalLabel,
  pairsFromSpecs,
  pairsParam,
  parsePairsParam,
  type GeneratorInputs,
  type Pair,
  type PlatformId,
  type Tone,
} from "@/lib/dualgen/engine";

const RECENT = "dualgen-recent-ids";

function readRecent() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(RECENT) || "[]") as string[];
    return Array.isArray(raw) ? raw.slice(0, 40) : [];
  } catch {
    return [];
  }
}

export function Generator({
  presetPlatform = "tiktok",
  presetGoal = "",
  heading = "Generate a pair",
}: {
  presetPlatform?: PlatformId;
  presetGoal?: GeneratorInputs["goal"];
  heading?: string;
}) {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [platform, setPlatform] = useState<PlatformId>(presetPlatform);
  const [tone, setTone] = useState<Tone>("direct");
  const [goal, setGoal] = useState<GeneratorInputs["goal"]>(presetGoal);
  const [pairs, setPairs] = useState<Pair[]>([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const inputs = useMemo<GeneratorInputs>(() => ({ topic, audience, platform, tone, goal }), [topic, audience, platform, tone, goal]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const nextTopic = q.get("topic") || "";
    const nextAudience = q.get("audience") || "";
    const nextPlatform = (q.get("platform") || presetPlatform) as PlatformId;
    const nextTone = (q.get("tone") || "direct") as Tone;
    const nextGoal = (q.get("goal") || presetGoal) as GeneratorInputs["goal"];
    if (nextTopic) setTopic(nextTopic);
    if (nextAudience) setAudience(nextAudience);
    if (nextPlatform in PLATFORMS) setPlatform(nextPlatform);
    if ((TONES as readonly string[]).includes(nextTone)) setTone(nextTone);
    if (!nextGoal || (GOALS as readonly string[]).includes(nextGoal)) setGoal(nextGoal);
    if (!nextTopic) return;
    const specs = parsePairsParam(q.get("pairs"));
    if (q.get("h") && q.get("p")) specs.unshift({ h: q.get("h")!, p: q.get("p")! });
    const base: GeneratorInputs = {
      topic: nextTopic,
      audience: nextAudience,
      platform: nextPlatform in PLATFORMS ? nextPlatform : presetPlatform,
      tone: (TONES as readonly string[]).includes(nextTone) ? nextTone : "direct",
      goal: !nextGoal || (GOALS as readonly string[]).includes(nextGoal) ? nextGoal : presetGoal,
    };
    const restored = specs.length ? pairsFromSpecs(base, specs) : [];
    if (restored.length) setPairs(restored);
  }, [presetGoal, presetPlatform]);

  function run() {
    if (!topic.trim()) {
      setError("Add a topic or niche first. That is the one required field.");
      setPairs([]);
      return;
    }
    setError("");
    const recent = readRecent();
    const seed = (Math.floor(Math.random() * 0xffffffff) ^ Date.now()) >>> 0;
    const next = generatePairs({ ...inputs, topic: topic.trim(), audience: audience.trim() }, seed, 3, recent);
    setPairs(next);
    const ids = [...next.flatMap((p) => [p.hookId, p.promptId]), ...recent].slice(0, 40);
    window.localStorage.setItem(RECENT, JSON.stringify(ids));
    const url = new URL(window.location.href);
    url.searchParams.set("topic", topic.trim());
    if (audience.trim()) url.searchParams.set("audience", audience.trim());
    else url.searchParams.delete("audience");
    url.searchParams.set("platform", platform);
    url.searchParams.set("tone", tone);
    if (goal) url.searchParams.set("goal", goal);
    else url.searchParams.delete("goal");
    url.searchParams.set("pairs", pairsParam(next));
    window.history.replaceState({}, "", url.pathname + url.search);
  }

  async function copy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
    } catch {
      setCopied("");
      setError("Copy was blocked by the browser. Select the text instead.");
    }
  }

  return (
    <section className="rounded-lg border border-line bg-surface p-5 sm:p-8" aria-labelledby="generator-title">
      <p className="text-xs uppercase tracking-[0.18em] text-primary">Browser formula engine</p>
      <h2 id="generator-title" className="mt-2 text-3xl">{heading}</h2>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Three prompt and hook pairs. Built from the same formula library as dualgenai.com — {FORMULA_COUNTS.hooks} hooks and {FORMULA_COUNTS.prompts} prompts in this build. It runs here, with no account and no model API. It is not a live chatbot.
      </p>
      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <label className="block text-sm sm:col-span-2">
          Topic or niche
          <input value={topic} onChange={(e) => setTopic(e.target.value)} required className="mt-1 h-11 w-full border border-line bg-bg px-3 text-fg" placeholder="permit rules for a short-term rental" />
        </label>
        <label className="block text-sm">
          Audience
          <input value={audience} onChange={(e) => setAudience(e.target.value)} className="mt-1 h-11 w-full border border-line bg-bg px-3 text-fg" placeholder="new hosts" />
        </label>
        <label className="block text-sm">
          Platform
          <select value={platform} onChange={(e) => setPlatform(e.target.value as PlatformId)} className="mt-1 h-11 w-full border border-line bg-bg px-3 text-fg">
            {Object.entries(PLATFORMS).map(([id, p]) => <option key={id} value={id}>{p.label}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          Tone
          <select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className="mt-1 h-11 w-full border border-line bg-bg px-3 text-fg">
            {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          Goal
          <select value={goal} onChange={(e) => setGoal(e.target.value as GeneratorInputs["goal"])} className="mt-1 h-11 w-full border border-line bg-bg px-3 text-fg">
            <option value="">Any</option>
            {GOALS.map((g) => <option key={g} value={g}>{goalLabel(g)}</option>)}
          </select>
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="h-12 rounded-md bg-primary px-5 text-sm font-medium text-ink">Generate 3 pairs</button>
          {error ? <p className="mt-3 text-sm text-primary" role="alert">{error}</p> : null}
        </div>
      </form>
      {pairs.length ? (
        <ol className="mt-8 space-y-4">
          {pairs.map((pair, index) => (
            <li key={`${pair.hookId}-${pair.promptId}`} className="border border-line bg-bg p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Pair {index + 1} · {goalLabel(pair.goal)} · {pair.promptTitle}</p>
              <p className="mt-3 text-lg text-fg">{pair.hook}</p>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-body text-sm text-muted">{pair.prompt}</pre>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="inline-flex h-11 items-center gap-2 border border-line px-3 text-sm" onClick={() => copy(pair.hookId, pair.hook)}>
                  {copied === pair.hookId ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} Copy hook
                </button>
                <button type="button" className="inline-flex h-11 items-center gap-2 border border-line px-3 text-sm" onClick={() => copy(pair.promptId + index, pair.prompt)}>
                  {copied === pair.promptId + index ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} Copy prompt
                </button>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}
