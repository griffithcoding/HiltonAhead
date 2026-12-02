# AI Citation Landscape for Hilton Head Island Travel Queries

**Research date:** 2026-12-02. US English queries.

**Methodology note / major caveat up front.** Direct access to Perplexity, Google AI Overviews, ChatGPT and Gemini was **not possible** in this session: `www.perplexity.ai`, `babel42.io`, `aurascope.co` and `arxiv.org` all failed DNS resolution because they are outside this cloud session's network allow-list. So the "observe Perplexity's open citations" plan could not be executed.

What I **could** directly observe: the retrieval + citation surface of this session's own AI web-search tool, run live on five real Hilton Head queries. That is a genuine AI-assistant answer surface (an LLM answering a travel question from retrieved web sources and naming them), so it is reported below as *directly observed*, clearly separated from published third-party research, which is reported as *relayed*. It is **one** engine on **one** day with **one** run per query — the GEO literature below specifically warns that single-run measurements are unreliable.

No citation counts are invented anywhere in this document. Where a published figure could not be traced to a primary source, that is stated.

---

## Q1: What domains do AI answer engines cite for "best time to visit Hilton Head", "where to stay on Hilton Head", "Hilton Head vs Charleston"?

### Takeaway
Across five live Hilton Head queries on an AI search surface, the cited set was dominated by **independent and semi-independent travel blogs**, not by the official DMO or by large OTAs — and `hiltonahead.com` was itself cited on two of the five queries. The one structurally privileged domain is `hhi.com` (the island's commercial visitor portal), which surfaced on the two "planning fact" queries where a hard number was needed.

### Cited Findings — directly observed (this session's AI search tool, 2026-12-02)

**Query: "best time to visit Hilton Head Island"** — cited/retrieved domains, in returned order:
- `shortform.com`, `championtraveler.com`, `islaguru.com`, `avantstay.com` (vacation-rental brand blog), `travel.usnews.com`, `coastalvacationshhi.com` (local rental manager), **`hhi.com`**, **`hiltonahead.com`**, `travellersworldwide.com`, `besttimestovisit.com` — [observed result set](https://www.shortform.com/pages/travel/best-time-to-visit/best-time-to-visit-hilton-head-island.html)
- `hiltonahead.com/best-time-to-visit-hilton-head` was cited by title and URL — [hiltonahead.com](https://www.hiltonahead.com/best-time-to-visit-hilton-head)
- `hhi.com/plan-your-trip/best-time-to-visit/` was cited — [hhi.com](https://hhi.com/plan-your-trip/best-time-to-visit/)

**Query: "where to stay Hilton Head Island first time"** — cited/retrieved domains:
- `thebrokebackpacker.com`, `hotels.com`, **`tripadvisor.com` (the Hilton Head *forum*, not the listings page)**, `destinationlesstravel.com`, `officetooutdoors.com`, `travellemming.com`, `savannahfirsttimer.com`, `alexandrajenna.com`, `wakaabuja.com`, `expedia.com` — [observed result set](https://www.tripadvisor.com/ShowTopic-g54273-i170-k14662995-First_time_visitor_area_to_stay_recommendations-Hilton_Head_South_Carolina.html)
- Notable: `hiltonahead.com` did **not** appear for this query; neither did `hiltonheadisland.org` (the official DMO). The answer leaned on single-author blogs — `savannahfirsttimer.com`, `alexandrajenna.com`, `officetooutdoors.com`, `destinationlesstravel.com` — [savannahfirsttimer.com](https://savannahfirsttimer.com/hilton-head-island/)

**Query: "Hilton Head or Charleston better vacation"** — cited/retrieved domains:
- `talkofthevillages.com` (retiree forum, cited twice — two different URLs for the same thread), `trawlerforum.com` (boating forum), **`hiltonahead.com/hilton-head-vs-charleston`**, `insidershiltonhead.com`, `budgetyourtrip.com`, `travellerfacts.com`, `fodors.com` (community forum thread), `expedia.com` — [hiltonahead.com](https://www.hiltonahead.com/hilton-head-vs-charleston)
- This comparison query was the **most UGC/forum-heavy** of the five: 4 of 9 cited URLs were forum threads (`talkofthevillages.com` ×2, `trawlerforum.com`, `fodors.com`) — [talkofthevillages.com](https://www.talkofthevillages.com/forums/travel-forum-119/hilton-head-island-charleston-sc-255312/); [trawlerforum.com](https://www.trawlerforum.com/threads/hilton-head-vs-charleston.69393/)
- Reddit was **not** cited on this query, despite it being the archetypal "Reddit question". The forums cited were niche, non-Reddit ones.
- The answer explicitly flagged source quality: "several results are old forum posts and some are travel-marketing pages"

**Query: "things to do Hilton Head Island"** — cited/retrieved domains:
- **`hiltonheadisland.org`** (official DMO — appeared here, and only here, across all five queries; two separate URLs), `hotels.com/go` (Go Guides), `expedia.com`, `tripadvisor.com` (Attractions listing), `hiltonheadisland.com`, `thespiritedexplorer.com`, `hiltonhead.com`, `travel.usnews.com`, `deeparrival.com` — [hiltonheadisland.org](https://www.hiltonheadisland.org/see-do)
- The DMO page's own cited hook was a third-party ranking: Travel+Leisure "#1 Island in the Continental U.S." — [hiltonheadisland.org](https://www.hiltonheadisland.org/see-do)

**Query: "Hilton Head Island weather in March what to pack"** — cited/retrieved domains:
- `weather-and-climate.com`, `islandtimehhi.com`, **`hhi.com/plan-your-trip/weather/`**, `timetravella.com`, `vacation-weather.com`, plus a cluster of low-quality / parasite-SEO hosts: `edition.grimsbytelegraph.co.uk`, `listen.kunr.org`, `prototype.jacksonholetraveler.com`, `magazine.co-operativefood.co.uk` (×2) — [hhi.com](https://hhi.com/plan-your-trip/weather/)
- The engine selected `hhi.com` as the authoritative figure source precisely because it published a discrete table of numbers ("High 69° · Low 48° · Ocean 62° · Rain 3.9\"") and explicitly called the rest "low-quality travel blogs" — [hhi.com](https://hhi.com/plan-your-trip/weather/)
- `hiltonahead.com` has a `/hilton-head-weather/[month]` route family but was **not** cited here.

**Query: "best restaurants Hilton Head Island locals recommend"** — cited/retrieved domains:
- `hotels.com/go` (×2 incl. `is.hotels.com`), **`yelp.com` (×3 distinct search URLs)**, `comfyrentals.com`, `hiltonheadislanders.com`, `recommended.app` (×2), `restaurantji.com` — [yelp.com](https://www.yelp.com/search?find_desc=Restaurants&find_loc=Hilton+Head+Island%2C+SC)
- Restaurants was the only query where a **structured-listing aggregator** (Yelp) took multiple slots. Neither the DMO nor `hiltonahead.com` nor Tripadvisor's restaurant pages were cited.

### The Hilton Head competitive domain set (consolidated from the above)

| Tier | Domains observed cited |
|---|---|
| Official / local authority | `hiltonheadisland.org` (DMO), `hhi.com`, `hiltonheadisland.com`, `hiltonhead.com`, `insidershiltonhead.com`, `hiltonheadislanders.com`, `islandtimehhi.com` |
| Large publishers | `travel.usnews.com`, `fodors.com`, `shortform.com` |
| OTA / marketplace | `expedia.com`, `hotels.com` (incl. `hotels.com/go` Go Guides, `ca.hotels.com`, `is.hotels.com`), `tripadvisor.com`, `yelp.com`, `restaurantji.com`, `budgetyourtrip.com` |
| UGC / forums | `tripadvisor.com` forum (`/ShowTopic`), `talkofthevillages.com`, `trawlerforum.com`, `fodors.com/community` |
| Independent travel blogs | `travellemming.com`, `thebrokebackpacker.com`, `destinationlesstravel.com`, `savannahfirsttimer.com`, `officetooutdoors.com`, `alexandrajenna.com`, `thespiritedexplorer.com`, `deeparrival.com`, `travellersworldwide.com`, `travellerfacts.com`, `championtraveler.com`, `islaguru.com`, `recommended.app`, `timetravella.com` |
| Local lodging-operator blogs | `avantstay.com`, `coastalvacationshhi.com`, `comfyrentals.com` |
| Weather/data utilities | `weather-and-climate.com`, `besttimestovisit.com`, `vacation-weather.com` |
| Parasite / low-quality hosts | `edition.grimsbytelegraph.co.uk`, `listen.kunr.org`, `magazine.co-operativefood.co.uk`, `prototype.jacksonholetraveler.com` |
| **hiltonahead.com itself** | cited on "best time to visit" and "Hilton Head vs Charleston" |

### Inferences
- The real competitive set for `hiltonahead.com` is **not the DMO**. `hiltonheadisland.org` appeared on only one of six observed queries ("things to do"). The domains to beat are mid-size independent travel blogs with a destination-specific page per query.
- `hhi.com` is the key local rival on *planning-fact* queries (weather, best time), and it wins them with tabulated discrete numbers rather than prose. That is directly actionable: the `/hilton-head-weather/[month]` pages need the same table of hard figures (high/low/ocean temp/rainfall) that `hhi.com` publishes.
- Comparison queries ("X or Y") pull disproportionately from forums, and `hiltonahead.com` already ranks alongside them — comparison pages look like the highest-leverage page type for this site.
- The fact that four parasite-SEO subdomains were retrieved on a weather query suggests the retrieval layer for long-tail Hilton Head queries is thin and under-served — an opening for a real site.

### Gaps
- **No direct observation of Perplexity, ChatGPT, Google AI Overviews or Gemini citations.** Blocked by the session network allow-list (`www.perplexity.ai` unresolvable). This is the single biggest gap; the Hilton Head domain set above is from one AI search surface only.
- No multi-run / multi-day sampling, so volatility for these specific queries is unmeasured.

---

## Q2: Which domains show up in Google AI Overviews for Hilton Head travel queries specifically?

### Takeaway
No published dataset exists for Hilton Head specifically — this is the clearest gap in the research. Only destination-travel-category data is available.

### Cited Findings
- I found **no** research, tracking study or reporting that breaks out AI Overview sources for Hilton Head Island or the SC Lowcountry. Searches for Hilton Head AIO sources returned only the organic result set, not AIO citations.
- The closest proxy is category-level AIO travel data (see Q3).

### Gaps
- Hilton Head-specific AIO citation data: **does not appear to exist publicly**. Getting it requires either a GEO tracking tool with a Hilton Head prompt set, or manual logged AIO screenshots. The repo already has an `ai-visibility-checker` skill which is the right instrument for this.
- Note the project's own constraint: single-run AIO observations are unreliable; the GEO literature below recommends ≥7 runs per prompt per day.

---

## Q3: Published research on which domains dominate AI citations in US travel / destination-guide vertical, and which site categories win

### Takeaway
Relayed research converges on one finding that matters enormously to `hiltonahead.com`: **in Google AI Mode travel answers, independent travel blogs and content sites are the single largest source category** — one 100-prompt study put them at 56.8% of all citations. For ChatGPT, Tripadvisor is the most-cited travel vertical domain. For AI Overviews specifically, YouTube and other platforms dominate. Figures across studies are not comparable; methodologies differ sharply.

### Cited Findings (all relayed, not observed; most are vendor/agency research)

**Google AI Mode / AI Overviews — travel**
- A 100-query Google AI Mode travel study run 2026-07-09 found **independent travel blogs and content sites = 56.8% of all citations**, more than 10× the share of either other source type compared; destination-guide and itinerary prompts leaned most on blogs plus tour platforms `getyourguide.com`, `klook.com`, `kimkim.com`. Authors say the patterns, not the exact figures, are the stable finding; full dataset only on request — [search.agency](https://search.agency/blog/ai-mode-travel-guides-still-perform)
- Qvery's October 2026 research: Google AI Mode cited an independent guide in ~20% of travel answers, rising to ~46% for things-to-do questions — [qvery.ai](https://qvery.ai/blog/travel-brands-ai-search-visibility)
- AI Mode travel answers carry roughly **25–26 citations per answer** — [cloro.dev](https://cloro.dev/blog/hotel-travel-seo/); same Search Agency study reported as ~26 by [aurascope.co](https://aurascope.co/research/travel-ai-search/)
- Google self-citation is heavy: BrightEdge found `google.com` = 44.9% of AI Mode citations across a tracked set spanning travel, consumer product and finance — [brightedge.com](https://www.brightedge.com/resources/weekly-ai-search-insights/google-ai-mode-cites-itself-rich-results). A separate claim of "53% of travel citations to Google itself" could **not** be traced to a primary source — [anypost.ai](https://anypost.ai/blog/getting-cited-in-google-ai-mode-2026-guide)
- An aggregated AIO citation index ranks **YouTube** as the most-cited AIO domain overall and says travel queries cite YouTube ahead of Tripadvisor — [everything-pr.com](https://everything-pr.com/google-ai-overviews-citation-source-index-2026)
- A Babel42 AIO sample (1,259 travel answers) reported travel AIO sources as **YouTube 64.7%, Facebook 27.6%, Reddit 26.2%, Google's own pages 25.8%, Expedia 19.8%** — [babel42.io](https://babel42.io/research/ai-overviews-2026) *(relayed via search result summary; the page itself was unreachable from this session)*
- Same Babel42 sample reports travel AIOs are highly volatile: only ~10.5% of sites cited on one day are cited the next, and the first source changed 50.3% of the time — [babel42.io](https://babel42.io/research/ai-overviews-2026)
- A SEOZoom study of 75,000+ travel queries found that of 2,971 AI citations, **1,896 came from domains outside the organic top 10** and only 1,075 from top-10 domains — [seozoom.com](https://www.seozoom.com/travel-and-tourism-ai-goes-beyond-googles-top-10/)
- A 105-query travel AIO study (Indonesia market) found Google's AI cited **Instagram 104 times**, more than any OTA in its sample — [search.agency](https://search.agency/blog/travel-seo-ai-overviews-indonesia)
- A separate reported split of Google AI Mode travel prompts: independent travel blogs 56.8%, OTAs/booking 11.1%, video 9.7%, forums 7.3% — relayed via [scrunch.com](https://scrunch.com/blog/reddit-paradox-industry-breakdown-of-most-cited-ai-sources) summary; appears to be the same Search Agency dataset

**ChatGPT — travel**
- Promptwatch Sept–Oct 2026 ChatGPT travel data: **`skyscanner.net` top at 0.78% citation share**, then `going.com`, then `tripadvisor.com` at 0.49%; `reddit.com` 0.27%, tied with `airbnb.com`. Booking/search sites = 2.42% of travel citations, reviews/advice = 0.86% — [promptwatch.com](https://promptwatch.com/blog/ai-visibility-tool-for-travel)
- Study of 7,178 ChatGPT "things to do in" answers: **`tripadvisor.com` 6.8%** (1st), `reddit.com` 2.5% (2nd), `lonelyplanet.com` 2.1% (3rd) — relayed via [everything-pr.com](https://everything-pr.com/ai-platform-citation-source-index-2026)
- Hotel-recommendation queries: OTA/metasearch supply a large citation share with `tripadvisor.com` at 13%; community/social ≈ one third of citations, led by `reddit.com` at 17% — [cloro.dev](https://cloro.dev/blog/hotel-travel-seo/)
- Scrunch's industry breakdown: Tripadvisor is "far and away the No.1 citation source" for travel, with Reddit at the bottom of the top five; vertical specialists "punch above their weight" within their industry — [scrunch.com](https://scrunch.com/blog/reddit-paradox-industry-breakdown-of-most-cited-ai-sources)
- Cross-domain US ChatGPT baseline (all verticals, Ahrefs-based): `reddit.com` 16.8%, `wikipedia.org` 7.0%, `youtube.com` 2.5%, `tripadvisor.com` 1.5% (21st) — relayed via [everything-pr.com](https://everything-pr.com/ai-platform-citation-source-index-2026)
- Concentration: a Nokumo study (April 2026) reports **119 domains capture 50% of all AI travel citations** — relayed via search summary of [everything-pr.com](https://everything-pr.com/google-ai-overviews-citation-source-index-2026)

**Cross-engine divergence**
- A five-LLM study of identical questions found "almost no overlap" in cited sources across platforms — [getfancy.ai](https://www.getfancy.ai/article-cross-platform-citation-study)
- Practitioner DMO guidance recommends testing the same questions separately across ChatGPT, Claude, Gemini and Perplexity because results differ by assistant — [drifter.travel](https://drifter.travel/dispatches/ai-visibility-audit-checklist-for-dmos)

**Measurement reliability (academic)**
- A 2026 arXiv GEO paper finds brands appear in one AI answer and vanish from the next under identical prompts, and recommends **≥7 runs per prompt per day with rolling aggregation over 2–4 weeks** — [arxiv.org/pdf/2604.07585](https://arxiv.org/pdf/2604.07585)
- A separate arXiv preprint argues single-run visibility measurements are unreliable and citation metrics need uncertainty estimates — [arxiv.org/pdf/2603.08924v1](https://arxiv.org/pdf/2603.08924v1)

**DMOs specifically**
- Practitioner analysis stresses the mention-vs-citation gap: an AI may name a destination while sourcing from a travel blog, Reddit or TripAdvisor instead of the DMO; Airops research is cited as suggesting DMOs earn citations more readily for **events and local-experience content** — [speakerdeck.com](https://speakerdeck.com/dodgejd/now-what-moving-dmos-from-ai-awareness-to-action)
- Pew tracking relayed in a tourism context: clicks fall from ~15% to ~8% when an AI Overview is present — [wales.org](https://wales.org/ai-search-visibility-tourism/)
- Mentions and citations are "observations, not proof of bookings or incremental demand" — [drifter.travel](https://drifter.travel/dispatches/how-to-explain-ai-visibility-to-a-dmo-board)

### Inferences
- The two bodies of evidence tell different stories because they measure different engines. **ChatGPT favours big vertical aggregators (Tripadvisor, Skyscanner); Google AI Mode favours independent blogs.** For `hiltonahead.com`, Google AI Mode / AI Overviews is the realistically winnable surface, and ChatGPT is the hard one.
- "1,896 of 2,971 travel AI citations from outside the organic top 10" + "119 domains = 50% of AI travel citations" are not contradictory: AI travel citations are simultaneously *concentrated* at the head (platforms) and *long-tailed* at the specific-query level. An independent destination guide competes in the long tail, per-query, not for head share.
- The observed Hilton Head set (Q1) is **consistent with the Google AI Mode picture** (blog-dominated, DMO largely absent) and **inconsistent with the ChatGPT picture** (Tripadvisor-dominated). This is expected given the engine observed.

### Gaps
- Almost all travel citation data comes from GEO vendors marketing a product. Only the measurement-methodology papers are peer-review-adjacent. No independent academic dataset of destination-travel citations was found.
- Babel42, Aurascope, Scrunch, Promptwatch and arXiv pages could not be fetched directly (network allow-list), so their figures are relayed from search-result summaries and should be re-verified before publication or client use.

---

## Q4: How much do Reddit, TripAdvisor forums and UGC feature in destination-travel AI answers?

### Takeaway
The widespread claim that UGC dominates AI answers **does not hold cleanly for destination-travel planning queries**. Reddit's measured travel share ranges from 0.27% to 43.6% depending on study, engine, query type and date — a 160× spread that mostly reflects methodology, not reality. In my own live Hilton Head observations, Reddit was cited **zero times across six queries**, while non-Reddit niche forums and the Tripadvisor forum were cited.

### Cited Findings
- **Directly observed:** across six live Hilton Head queries, `reddit.com` was cited **zero times**. Forum citations that did occur were `tripadvisor.com/ShowTopic` (Hilton Head Forum), `talkofthevillages.com` (×2), `trawlerforum.com`, `fodors.com/community` — [tripadvisor.com forum](https://www.tripadvisor.com/ShowTopic-g54273-i170-k14662995-First_time_visitor_area_to_stay_recommendations-Hilton_Head_South_Carolina.html)
- **Directly observed:** UGC concentrated almost entirely in the **comparison** query ("Hilton Head or Charleston"), where 4 of 9 cited URLs were forum threads. Planning-fact queries (weather, best time) cited zero forums.
- Promptwatch Sept–Oct 2026 ChatGPT travel: `reddit.com` at **0.27%** citation share — [promptwatch.com](https://promptwatch.com/blog/ai-visibility-tool-for-travel)
- A June 2026 sample of ~250 travel queries across ChatGPT and Google AI Mode found Reddit in **43.6% of all answers and 71.3% of answers citing any source** — small sample, explicitly flagged as unrepresentative — relayed via [everything-pr.com](https://everything-pr.com/ai-platform-citation-source-index-2026)
- Babel42's travel AIO sample: `reddit.com` 26.2% — [babel42.io](https://babel42.io/research/ai-overviews-2026)
- ChatGPT "things to do in" (7,178 answers): Reddit 2.5%, second behind Tripadvisor — relayed via [everything-pr.com](https://everything-pr.com/ai-platform-citation-source-index-2026)
- Hotel queries: community/social ≈ one third of citations, Reddit 17% — [cloro.dev](https://cloro.dev/blog/hotel-travel-seo/)
- Reddit has the **highest citation throughput of any major domain (59%)** in hotel search — i.e. when retrieved it is usually cited, which explains why it looks dominant in some samples and marginal in others — [nicolassitter.com](https://www.nicolassitter.com/research/ai-citation-throughput-2026)
- Reddit's share is unstable: one source reports Reddit at 0.23% of citations, down from 3.71% in June; another reports a 73% fall in ChatGPT's daily Reddit citations over two days in August 2026 — relayed via [promptwatch.com](https://promptwatch.com/data)
- Cross-industry (not travel) Reddit figures are much higher — 40.1% citation frequency across AI models (attributed to Visual Capitalist / Profound), and 16.8% of all US ChatGPT queries — which is likely the origin of the "UGC dominates" narrative — relayed via [scrunch.com](https://scrunch.com/blog/reddit-paradox-industry-breakdown-of-most-cited-ai-sources)
- Scrunch's most-cited travel subreddit is **r/TravelHacks** — [scrunch.com](https://scrunch.com/blog/reddit-paradox-industry-breakdown-of-most-cited-ai-sources)
- SEOZoom and the Indonesian study both show social platforms (Instagram, Facebook) outranking OTAs in travel AIO citations — [seozoom.com](https://www.seozoom.com/travel-and-tourism-ai-goes-beyond-googles-top-10/); [search.agency](https://search.agency/blog/travel-seo-ai-overviews-indonesia)

### Inferences
- **The "UGC dominates AI answers" claim is largely a cross-industry artifact being mis-applied to travel.** Reddit's genuine strength is subjective/experiential and *product-comparison* queries. For a specific small US destination like Hilton Head, Reddit's corpus is thin, and engines reach for destination-specific blogs instead.
- UGC risk to `hiltonahead.com` is concentrated on **comparison and "is it worth it / which area" queries**, not on factual planning pages. The defensible move on those queries is to publish the thing forums produce badly: a structured, hard-numbers comparison with explicit trade-offs — which is what the engine cited `hiltonahead.com/hilton-head-vs-charleston` for.
- Reddit's high throughput + low retrieval for Hilton Head means the threat is latent: if Reddit's Hilton Head corpus thickens, it would likely be cited.

### Gaps
- No study found that measures Reddit citation share for **single small US destinations** (as opposed to "travel" as a vertical). The 160× spread in reported Reddit shares is unresolvable from available sources — the studies simply are not measuring the same thing, and none publish comparable per-query-type breakdowns.
- Tripadvisor forum vs Tripadvisor listings citation split is not broken out in any source found; my observations show both being cited for different query types, which no published study distinguishes.

---

## Q5: Does any independent single-author travel guide get cited for a destination, and what appears to earn it?

### Takeaway
Yes — directly observed, repeatedly. Single-author destination blogs were cited on the "where to stay" and "best time" queries, and `hiltonahead.com` itself was cited twice. The pattern across both my observations and published research is that what earns the citation is **a single narrowly-scoped page that answers exactly one query and carries discrete first-hand specifics** — not domain size.

### Cited Findings

**Directly observed single-author / small-team guides cited for Hilton Head:**
- `savannahfirsttimer.com` — "Hilton Head Island: 2026 First-Timer's Guide", a regional single-author guide site that expanded from Savannah into the adjacent destination — [savannahfirsttimer.com](https://savannahfirsttimer.com/hilton-head-island/)
- `thespiritedexplorer.com` — explicitly identified by the answering engine as "a personal blog", and quoted for a first-person judgement ("kayaking in the Broad Creek Tidal Estuary [is] its absolute favorite thing to do on Hilton Head") — [thespiritedexplorer.com](https://thespiritedexplorer.com/things-to-do-hilton-head-island-sc/)
- `officetooutdoors.com` — "The Ultimate 4-Day Guide to Hilton Head Island for First-Time Visitors"; a **specific trip-length itinerary**, cited on the where-to-stay query — [officetooutdoors.com](https://www.officetooutdoors.com/guide-to-hilton-head-island/)
- `alexandrajenna.com` — personal-name domain, cited for a where-to-eat/stay/do guide — [alexandrajenna.com](https://www.alexandrajenna.com/post/the-ultimate-hilton-head-island-travel-guide-where-to-eat-stay-what-to-do)
- `destinationlesstravel.com` — cited for "3 Best Areas & Hotels", a **numbered, bounded** answer — [destinationlesstravel.com](https://destinationlesstravel.com/where-to-stay-on-hilton-head-island-south-carolina/)
- `insidershiltonhead.com` — a local independent, cited on the Charleston comparison for a cost-of-living/visiting angle no other source covered — [insidershiltonhead.com](https://insidershiltonhead.com/hilton-head-or-charleston-comparing-the-cost-of-living-and-visiting/)
- `hiltonahead.com` — cited on 2 of 6 queries, each time for a page whose **URL and title map 1:1 to the query** (`/best-time-to-visit-hilton-head`, `/hilton-head-vs-charleston`) — [hiltonahead.com](https://www.hiltonahead.com/hilton-head-vs-charleston)

**Published research on what earns small-site citations (relayed; practitioner-grade evidence, largely self-reported):**
- An audit of 15 domains found pages with original data (surveys, case studies, proprietary research) or owned insights (unique frameworks, firsthand experience) cited significantly more than generic how-to content — relayed via [tryvizup.com](https://www.tryvizup.com/blog/chatgpt-citation-smaller-sites)
- Retrieval candidate pools for niche queries are smaller, so competition is lower; "our most-cited pages are the narrowest ones, a single product review or a single head-to-head comparison" — relayed via [mrktcorrect.com](https://mrktcorrect.com/blog/how-to-get-cited-by-chatgpt)
- Pages with specific statistics, pricing or performance metrics were cited more often; question-shaped headings with direct answers get picked more — [datobra.com](https://www.datobra.com/how-im-optimizing-my-small-blog-to-get-cited-by-ai-based-on-actual-research/)
- Domain authority is "an edge, not a gate": an identical answer on a higher-authority site usually wins, but small sites can compensate with depth and specificity — [ranki.io](https://ranki.io/blog/chatgpt-citations-how-to-get-mentioned)
- An Ahrefs analysis reportedly found AI-cited pages run ~26% fresher than top organic Google results, with ChatGPT pulling hardest toward recent content — relayed via [tryvizup.com](https://www.tryvizup.com/blog/chatgpt-citation-smaller-sites)
- A 2026 study of business-software queries reportedly found ~82% of ChatGPT citations went to independent/niche blogs and vendor pages — **could not be traced to the original study**; treat as unverified — relayed via [tryvizup.com](https://www.tryvizup.com/blog/chatgpt-citation-smaller-sites)
- A documented individual case: a solo blogger's account of getting cited in ChatGPT — [foundinai.buzzsprout.com](https://foundinai.buzzsprout.com/2527394/episodes/18165733-how-i-got-my-blog-cited-in-chatgpt-and-what-it-means-for-ai-search)

### Inferences
- The observed pattern that best explains citation of independents here is **query-to-URL correspondence plus a bounded answer shape**: "3 Best Areas", "4-Day Guide", "Month-by-Month", "vs Charleston". Every independent cited had a page whose title restated the query and whose body promised a finite enumerated answer.
- The engine's own commentary on the weather query — preferring `hhi.com` because it had a discrete numeric table and dismissing competitors as "low-quality travel blogs" — is the clearest signal in the whole dataset: **discrete verifiable numbers beat prose on fact queries.** `hiltonahead.com`'s weather pages were not cited where `hhi.com`'s table was.
- Freshness markers appear to matter: nearly every cited independent title carried "2026" or "Updated". `hiltonahead.com`'s cited titles both carried "(2026)". The engine separately flagged uncited pages as dated "2,000 or more days ago".
- First-person specificity got the one direct *quotation* in the dataset (`thespiritedexplorer.com`'s named tidal estuary), suggesting named micro-places plus a stated personal verdict are quotable in a way generic listicles are not.

### Gaps
- Cannot establish *why* `hiltonahead.com` was cited rather than correlate it — one run, one engine, no A/B. The site's stated GEO investments (LLM crawler allow-list, `llms.txt`, Speakable schema, TLDR blocks) cannot be credited or discounted from this evidence; no study found isolates `llms.txt` or Speakable schema as a citation driver, and I found **no** evidence that `llms.txt` affects citation at all.
- No published case study of a single-author *destination* guide winning citations with a measured before/after. The practitioner evidence is from SaaS/finance/product niches.
