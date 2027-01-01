/* DualGenAI: pageviews plus four allowlisted click events (real clicks on exact buyer-CTA URLs); exact trusted campaign tags, no prompt input or arbitrary query data. */
(function () {
  "use strict";
  const WEBSITE = "cc942ee4-0af2-47da-b8da-b91fe66e418a";
  const DOMAINS = new Set(["dualgenai.com", "www.dualgenai.com"]);
  const PUBLIC_PATHS = new Set(["/", "/ai-hook-generator.html", "/blog-prompt-generator.html", "/books", "/books/", "/books/index.html", "/chatgpt-prompt-generator.html", "/cold-email-prompt-generator.html", "/email-subject-line-generator.html", "/facebook-reels-hooks.html", "/faceless-youtube-channel-hooks.html", "/generator", "/generator/", "/generator/index.html", "/index.html", "/instagram-reel-hooks.html", "/linkedin-hook-generator.html", "/pinterest-video-pin-hooks.html", "/podcast-prompt-generator.html", "/prompt-bible", "/prompt-bible/", "/prompt-bible/index.html", "/services", "/services/", "/services/index.html", "/sponsor.html", "/tiktok-hook-generator.html", "/vault", "/vault/", "/vault/index.html", "/x-hook-generator.html", "/youtube-hook-generator.html"]);
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const CAMPAIGNS = new Set([["facebook","organic_social","total_discovery_lane_a","d02_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d03_facebook_pdf",""],["facebook","organic_social","total_discovery_lane_a","d04_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d05_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d06_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d07_facebook_linkedin",""],["facebook","organic_social","total_discovery_lane_a","d08_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d10_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d11_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d12_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d13_facebook_generator",""],["facebook","organic_social","total_discovery_lane_a","d14_facebook_generator",""],["instagram","organic_social","total_discovery_lane_a","d02_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d03_instagram_pdf",""],["instagram","organic_social","total_discovery_lane_a","d04_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d05_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d06_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d07_instagram_linkedin",""],["instagram","organic_social","total_discovery_lane_a","d08_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d10_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d11_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d12_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d13_instagram_generator",""],["instagram","organic_social","total_discovery_lane_a","d14_instagram_generator",""],["linkedin","organic_social","total_discovery_lane_a","d02_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d03_linkedin_pdf",""],["linkedin","organic_social","total_discovery_lane_a","d04_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d05_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d06_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d07_linkedin_linkedin",""],["linkedin","organic_social","total_discovery_lane_a","d08_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d10_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d11_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d12_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d13_linkedin_generator",""],["linkedin","organic_social","total_discovery_lane_a","d14_linkedin_generator",""],["pinterest","organic_social","first_dollar_lane_a","d01_hook_prompt",""],["pinterest","organic_social","first_dollar_lane_a","d02_free_hooks",""],["pinterest","organic_social","total_discovery_lane_a","d04_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d05_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d06_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d07_pinterest_linkedin",""],["pinterest","organic_social","total_discovery_lane_a","d08_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d10_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d11_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d12_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d13_pinterest_generator",""],["pinterest","organic_social","total_discovery_lane_a","d14_pinterest_generator",""],["tiktok","organic_social","total_discovery_lane_a","d02_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d03_tiktok_pdf",""],["tiktok","organic_social","total_discovery_lane_a","d04_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d05_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d06_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d07_tiktok_linkedin",""],["tiktok","organic_social","total_discovery_lane_a","d08_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d10_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d11_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d12_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d13_tiktok_generator",""],["tiktok","organic_social","total_discovery_lane_a","d14_tiktok_generator",""],["x","organic_social","total_discovery_lane_a","d02_x_generator",""],["x","organic_social","total_discovery_lane_a","d03_x_pdf",""],["x","organic_social","total_discovery_lane_a","d04_x_generator",""],["x","organic_social","total_discovery_lane_a","d05_x_generator",""],["x","organic_social","total_discovery_lane_a","d06_x_generator",""],["x","organic_social","total_discovery_lane_a","d07_x_linkedin",""],["x","organic_social","total_discovery_lane_a","d08_x_generator",""],["x","organic_social","total_discovery_lane_a","d10_x_generator",""],["x","organic_social","total_discovery_lane_a","d11_x_generator",""],["x","organic_social","total_discovery_lane_a","d12_x_generator",""],["x","organic_social","total_discovery_lane_a","d13_x_generator",""],["x","organic_social","total_discovery_lane_a","d14_x_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d02_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d03_youtube_shorts_pdf",""],["youtube_shorts","organic_social","total_discovery_lane_a","d04_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d05_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d06_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d07_youtube_shorts_linkedin",""],["youtube_shorts","organic_social","total_discovery_lane_a","d08_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d10_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d11_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d12_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d13_youtube_shorts_generator",""],["youtube_shorts","organic_social","total_discovery_lane_a","d14_youtube_shorts_generator",""]].map(row => JSON.stringify(row)));
  if (!DOMAINS.has(location.hostname) || location.protocol !== "https:" ||
      !PUBLIC_PATHS.has(location.pathname) || navigator.doNotTrack === "1" ||
      navigator.doNotTrack === "yes" || window.doNotTrack === "1" ||
      window.doNotTrack === "yes" || window.dualgenAnalyticsLoaded) return;
  // QA opt-out: on a test browser run localStorage.setItem("dualgen_qa","1") once; nothing is sent from it.
  try { if (localStorage.getItem("dualgen_qa") === "1") return; } catch (e) {}
  window.dualgenAnalyticsLoaded = true;
  const startURL = new URL(location.href);
  const startReferrer = document.referrer;
  const utm = UTM_KEYS.map(key => startURL.searchParams.get(key) || "");
  const safeQuery = new URLSearchParams();
  if (CAMPAIGNS.has(JSON.stringify(utm))) {
    UTM_KEYS.forEach((key,i) => { if (utm[i]) safeQuery.set(key,utm[i]); });
  }
  const canonicalPage = startURL.origin + startURL.pathname + (safeQuery.size ? "?" + safeQuery.toString() : "");
  function safeReferrer(raw) {
    if (!raw) return "";
    try {
      const url = new URL(raw, startURL.origin);
      if (!["https:","http:"].includes(url.protocol) || url.username || url.password) return "";
      if (DOMAINS.has(url.hostname)) return PUBLIC_PATHS.has(url.pathname) ? url.pathname : "/";
      return url.origin;
    } catch { return ""; }
  }
  // Exact-match allowlist: a click counts only on an anchor whose full href equals one of these strings.
  // The event carries only {page, placement}: never prompt input, query strings, email text or ids.
  const CLICK_TARGETS = {
    "https://ptotten.gumroad.com/l/mbntbq": "prompt_bible_click",
    "https://ptotten.gumroad.com/l/cvqcx": "starter_kit_click",
    "https://dualgenai.com/quick-fix-inquiry.html": "quickfix_inquiry_click",
    "mailto:ptotten7@gmail.com?subject=Implementation%20inquiry": "implementation_inquiry_click"
  };
  const CLICK_EVENTS = new Set(Object.values(CLICK_TARGETS));
  let armed = null;
  let sent = false;
  window.dualgenAnalyticsBeforeSend = function (type, payload) {
    // Umami's pageview uses type=event, no event name. Other events/identity/errors are dropped.
    if (type === "event" && payload && CLICK_EVENTS.has(payload.name) && armed && payload.name === armed.name &&
        payload.website === WEBSITE && !payload.id) {
      const d = armed; armed = null;
      return {
        website: WEBSITE, hostname: startURL.hostname, url: canonicalPage,
        referrer: "", title: "DualGenAI " + startURL.pathname,
        name: d.name, data: { page: d.page, placement: d.placement }
      };
    }
    if (sent || type !== "event" || !payload || payload.name || payload.data ||
        payload.id || payload.website !== WEBSITE) return false;
    sent = true;
    return {
      website: WEBSITE,
      hostname: startURL.hostname,
      url: canonicalPage,
      referrer: safeReferrer(startReferrer),
      title: "DualGenAI " + startURL.pathname,
      screen: /^\d{1,5}x\d{1,5}$/.test(payload.screen || "") ? payload.screen : undefined,
      language: /^[A-Za-z-]{1,24}$/.test(payload.language || "") ? payload.language : undefined
    };
  };
  const tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.defer = true;
  tracker.referrerPolicy = "no-referrer";
  tracker.setAttribute("data-website-id", WEBSITE);
  tracker.setAttribute("data-domains", "dualgenai.com,www.dualgenai.com");
  tracker.setAttribute("data-before-send", "dualgenAnalyticsBeforeSend");
  tracker.setAttribute("data-auto-track", "false");
  tracker.setAttribute("data-auto-pageview", "false");
  tracker.setAttribute("data-performance", "false");
  tracker.setAttribute("data-errors", "false");
  tracker.setAttribute("data-exclude-search", "true");
  tracker.setAttribute("data-exclude-hash", "true");
  tracker.setAttribute("data-do-not-track", "true");
  tracker.setAttribute("data-fetch-credentials", "omit");
  tracker.addEventListener("load", function () {
    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track();
      // One event per real (trusted) primary click on an anchor whose href is exactly on the allowlist.
      document.addEventListener("click", function (e) {
        if (!e.isTrusted || e.button !== 0) return;
        const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
        const name = a && Object.prototype.hasOwnProperty.call(CLICK_TARGETS, a.href) ? CLICK_TARGETS[a.href] : "";
        if (!name) return;
        armed = { name: name, page: location.pathname, placement: a.closest(".offer-bar") ? "offer_bar" : "page" };
        try { window.umami.track(name); } catch (err) {}
        armed = null;
      }, true);
    }
  }, { once: true });
  document.head.appendChild(tracker);
})();
