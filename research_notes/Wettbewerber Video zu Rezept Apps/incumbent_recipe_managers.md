# Incumbent recipe managers & meal planners: social-video (TikTok/Instagram/YouTube) → written-recipe import (status Dec 2026)

> Method note for the report writer: In this session WebFetch was blocked for almost every host (pluckrecipes.com, cookbookmanager.com, plantoeat.com help center, mela.recipes, paprikaapp.com, recipekeeperonline.com all failed with "host not allowed"). All findings below come from WebSearch result summaries. The URLs are the pages those summaries were based on. Many secondary sources are comparison blogs run by competing AI recipe apps (Pluck, Peel, ReciMe-like apps, RecipeOne, Deglaze, Pntrypal, Nutrola, etc.), so they have a commercial bias. Where possible I used primary sources (vendor blogs/news, App Store version notes, GitHub release notes, TechCrunch). App Store/Play rating counts are approximate and mostly second-hand.

## Q1. Which established apps already offer social video → recipe import, and since when?

### Takeaway
By Dec 2026 most major incumbents have some social import. Only a few go beyond the caption: **Paprika 4** (launched 6 Nov 2026, Premium, uses video transcript), **Plan to Eat** (audio transcription + AI vision on on-screen text for Instagram Reels since March 2026, desktop) and **Mealie** (self-hosted, v3.13.0, Whisper transcription). The rest (Mela, Pestle, Recipe Keeper, Copy Me That, Cookpad, Kitchen Stories, Samsung Food) read the caption/description, follow a linked recipe page, or are unclear. AnyList, Crouton and SideChef have no social-video import (SideChef lists one as "coming soon"). Yummly shut down on 20 Dec 2024.

### Cited Findings

#### Master table (one row per app)

| App | URL / company / country | Platforms | Social video import? | Sources supported | Video AI (audio/on-screen) vs caption only | Feature launch | Core features | Pricing | Ratings / users | German |
|---|---|---|---|---|---|---|---|---|---|---|
| **Paprika Recipe Manager 4** | paprikaapp.com; Hindsight Labs (US per package name `com.hindsightlabs`) | iOS, Android, macOS, Windows | **Yes (Premium)** | TikTok, Instagram, Facebook, YouTube (Pinterest not covered per one review) | **Partial video AI**: follows recipe link in caption. If the recipe is only in the video, extracts it from the **video transcript**. Metered, needs Paprika account | Paprika 4 GA **6 Nov 2026** | Grocery list, meal planner, pantry, scaling, web clipper | Paprika 4 free. Premium **$14.99/yr (intro)**, 7-day trial. Paprika 3 was one-time purchase per platform | Paprika 3 US App Store ~54–55K ratings, 4.9★. Play ~870K installs (blog figures) | Not verified |
| **Plan to Eat** | plantoeat.com; (US, not re-verified) | Web, iOS, Android | **Yes** | Instagram, TikTok, Facebook, Pinterest, Substack (FAQ). YouTube per 3rd party | **Yes (desktop)**: March 2026 added auto audio transcription for IG reels with spoken recipes + **AI vision for on-screen text**. Older help doc said captions/comments only | Social import earlier. Audio/vision **Mar 2026**. "More accurate" social saving cited in **17 Dec 2026** recap | Meal planner, shopping list, recipe book. Nutrition tracker added 2026 | 14-day trial, **no free plan** (3rd party). Price not verified | Not found | Not verified (likely English-only) |
| **Mealie** (self-hosted, OSS) | github.com/mealie-recipes/mealie; open-source community | Self-hosted web/PWA | **Yes** (needs OpenAI-compatible key) | YouTube, TikTok, Instagram | **Yes, real video processing**: yt-dlp downloads the video, audio is transcribed (e.g. OpenAI whisper-1), then an LLM builds the recipe | **v3.13.0** (date not captured) | Meal plan, shopping list, household | Free (self-host + own AI API costs) | n/a | Not verified |
| **Mela** | mela.recipes; developer not verified | iOS, iPadOS, macOS only | **Partial** | YouTube, TikTok, Instagram | **Caption/description only**: on-device ML importer reads the video description, not audio or frames | **v2.5, 22 Jan 2025** | Grocery list (Reminders), meal planning (Calendar), cookbook scanning | One-time purchase (amount not verified) | Not captured | Not verified |
| **Pestle** | pestleai.com / pestlechef.app; company not verified | **iOS only** | **Partial** | Instagram Reels, TikTok (+web) | **Caption only**: on-device ML parses the caption. Does not watch or listen to the video | Reels **Jul 2024**. TikTok **25 Nov 2024** | Meal plan, grocery list, cook mode, sharing | Free (15 recipes). Pro **$2.99/mo, $24.99/yr**. Lifetime $39.99 or $49.99 (conflicting) | 4.7★, ~1.9K ratings (one source, Nov 2026) | Not verified |
| **Recipe Keeper** (Tudorspan) | recipekeeperonline.com; Tudorspan (country not verified) | iOS, Android, Windows, Mac, web | **Partial** | Instagram, TikTok. No YouTube or Facebook | **Caption/post text (+OCR)**, no AI per Pluck | **v3.41.1, Oct 2024** (per Pluck) | Meal planner, shopping list, scaling | Freemium + Pro (price not verified) | Not captured | Not verified |
| **Copy Me That** | copymethat.com; company not verified | Web, iOS, Android, Chrome ext. | **Partial / limited** | Instagram, Facebook (via extension), "most apps" | **Caption or visible text only**. User review (Jan 2026): extension now gets IG/FB video pages "when text is on screen". Reel import rated "Limited" | Not dated | Shopping list, meal planner | Free up to 40 recipes. Membership $0.99/mo or $12/yr, lifetime on App Store | Not captured | Not verified |
| **Samsung Food** (formerly Whisk, rebranded 30 Aug 2023) | samsungfood.com; Samsung Electronics (KR), Whisk team UK origin (not re-verified) | iOS, Android, web, Samsung Family Hub fridges | **Unclear / disputed** | Officially documented: creators linking from social bios to their Samsung Food recipes. 3rd parties claim TikTok/IG/YouTube share | **Mostly link/caption-based**. Hands-on test: works when creator links a full written recipe; no proof of arbitrary-video extraction. One review: pulls YouTube captions, other platforms hit-or-miss | Snap & save from photos/screenshots in **v2.46.0, Aug 2025** (Food+) | Meal planner, shopping list, nutrition, Vision AI fridge inventory (Food+), Smart Cook Mode, Family Hub integration | Free core. **Food+ $6.99/mo or $59.99/yr**, 7-day trial | App Store ~4.8★ (~6.4K ratings). Play ~3.8M installs, 4.5★ (blog figures) | Not verified |
| **Cookpad** | cookpad.com; Cookpad Inc. (Japan) | iOS, Android, web | **Yes** | Instagram, TikTok, X, websites | AI extraction of ingredients/steps from post. Video audio processing **not confirmed** (likely caption/post) | "Recipe Scrap" launched **19 Mar 2026** (Japan, per secondary blog). Global app lists IG/TikTok import | UGC recipe community, personal cookbook, meal planner | Freemium (premium price not verified) | Not captured | Not verified (Cookpad is multi-country) |
| **Kitchen Stories** | kitchenstories.com; Berlin (background knowledge, not re-verified) | iOS (importer iOS-only per one source), Android | **Partial (Plus only)** | Instagram, food blogs, any website | Not specified (likely caption/page) | Existed by **Dec 2025** | Curated recipes/videos, custom recipe library | Plus €7.99/mo. €39.99–79.99/yr (conflicting). App Store US: $6.99/$79.99, sale $34.99. Reverse trial: 6 imports | Not captured | Yes, German brand (not re-verified) |
| **AnyList** | anylist.com; company not verified | iOS, Android, web, Mac | **No** | Web recipe sites only | n/a. In a Nov 16–18, 2026 test both video imports errored | n/a | Best-in-class shared grocery lists, meal plan, recipes | Free (5 web imports). Complete subscription unlimited | ~82K ratings, 4.9★ (blog figure) | Not verified |
| **Crouton** | crouton.app; dev Devin Davies (NZ), **acquired by Combustion Inc.** (US) | iOS, iPadOS, macOS, watchOS | **No** (social not listed) | Web (schema.org), photo, PDF, text, cookbook OCR | n/a. AI "Smart Import" for photo/PDF/pasted text in Discover tier | n/a | Meal planner, shopping list, cook mode, Combustion probe integration | Free + Plus + "Discover" subscription | Apple Design Award 2024 (Interaction) | Not verified |
| **SideChef** | sidechef.com | iOS, Android, web, B2B | **No (announced "coming soon")** | Planned: TikTok, Instagram, YouTube "Social Link Converter" | Planned | Not launched as of sources | Step-by-step cooking, Recipe Clipper (web), shoppable recipes | Not verified | Not captured | Not verified |
| **Tandoor Recipes** (self-hosted, OSS) | github.com/TandoorRecipes; open-source | Self-hosted web | **Not native for video**. Native AI import of text (rate limit default 60/h/user). Video via community add-ons | Via add-ons: IG Reels, TikTok, YouTube | Add-ons (reel-to-tandoor, pick-a-recipe, recipe-ingest) download, Whisper-transcribe and use LLM/vision | n/a | Meal plan, shopping list | Free | n/a | Not verified |
| **Instacart** | instacart.com (US) | Web/apps | **No consumer import**. Creator-side: TikTok "See Recipe" shoppable button | TikTok (creator program) | n/a | ~2022 (Grocery Dive) | Grocery delivery | n/a | n/a | n/a |
| **Walmart** | walmart.com (US) | — | **No**. Only a "Trending on TikTok" grocery section | — | n/a | — | — | — | — | — |
| **Google (Gemini/NotebookLM)** | — | — | **No dedicated feature**. Generic Gemini can summarize a YouTube recipe video from its captions | YouTube | Gemini uses YouTube captions | — | — | — | — | — |
| **Apple (Notes/Safari/Visual Intelligence)** | — | — | **No feature found** | — | — | — | — | — | — | — |
| **Yummly** | Whirlpool (US) | — | **Shut down 20 Dec 2024** | — | — | — | — | — | — | — |
| Tasty, BigOven, Mealime, Cooklist, Umami, Recipe Box, Notion templates | — | — | **No evidence found** of social-video import (see Gaps) | — | — | — | — | — | — | — |

#### Per-app source citations

**Paprika**
- Paprika 4 is available to all users (announced 6 Nov 2026). Free on all platforms, optional Premium subscription at an introductory $14.99/yr with a 7-day trial — [Paprika News](https://www.paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/)
- Premium: "Save recipes from TikTok, Instagram, Facebook, and YouTube." App Store version notes: "Paprika now follows that link and downloads the recipe from the link. When a social media post only has the recipe in the video, Paprika now extracts the recipe out of the video's transcript." — [App Store: Paprika Recipe Manager 4](https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868)
- Social import needs a Paprika account plus Premium, and its use is limited (metered). Paprika 3 owners without Premium can still load those sites in the built-in browser and use the original website downloader — [Paprika News](https://www.paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/) (via search summary)
- A review says Paprika 4 still doesn't cover Pinterest and doesn't turn a spoken video into a recipe the way video-to-recipe apps do. This conflicts with the App Store transcript claim — [CookBuddy](https://cookbuddy.ai/blog/paprika-recipe-manager-review-2026); others say it reads the post's caption/description — [Cookfolio](https://getcookfolio.com/en/blog/best-apps-save-instagram-tiktok-recipes/)
- Developer namespace "hindsightlabs" on Google Play — [Google Play](https://play.google.com/store/apps/details?id=com.hindsightlabs.paprika.android.v3&hl=en_US)
- Ratings: Paprika 3 ~53.9K–55K US App Store ratings at 4.9★, ~870K Play installs (figures from 2026 comparison blogs, not official) — [Remy blog](https://www.remyapp.io/blog/the-best-paprika-app-alternatives-in-2026-ranked), [AppsTested](https://appstested.com/best-recipe-apps/)

**Plan to Eat**
- Official FAQ: "you can also import recipes from social media apps like Instagram, Facebook, Pinterest, Substack, and more" — [Plan to Eat FAQ](https://www.plantoeat.com/tour/frequently-asked-questions/)
- March 2026 update: on desktop, Instagram reels where the recipe is spoken can now be imported, because the app automatically transcribes the audio and extracts the recipe. A separate change uses AI vision to read on-screen text. Limitation: reels whose audio is music only — [Plan to Eat blog, Mar 2026](https://www.plantoeat.com/blog/2026/03/whats-new-at-plan-to-eat-march-2026/)
- 17 Dec 2026 year-end recap: saving recipes from Instagram, TikTok and other social platforms is "more accurate" (no detail given) — [Plan to Eat blog, Dec 2026](https://www.plantoeat.com/blog/2026/12/2026-at-plan-to-eat-big-app-updates-a-nutrition-tracker-and-more/)
- Older help-center doc: only posts with recipe details or a recipe URL in the caption or comments can be imported. "recipe data cannot be pulled from only audio or video at this time" (undated, superseded by the Mar 2026 update) — [Plan to Eat Help: Instagram](https://learn.plantoeat.com/doc/import-recipes-from-instagram); TikTok help page exists — [Plan to Eat Help: TikTok](https://learn.plantoeat.com/doc/import-recipes-from-tiktok-app)
- Plan to Eat published a competitive post targeting ReciMe ("Is Recime worth it?", Aug 2026), so it sees AI-native importers as direct rivals — [Plan to Eat blog](https://www.plantoeat.com/blog/2026/08/is-recime-worth-it-what-the-reviews-dont-tell-you/)
- Third party: imports from IG, FB posts/Reels, TikTok, YouTube, Pinterest via share extension, link or browser extension. Transcribes audio and reads on-screen text on IG and FB. 14-day trial, no free plan — [Pntrypal](https://pntrypal.com/blog/best-apps-to-save-recipes-from-social-media)

**Mealie**
- v3.13.0 release notes: Mealie can now import recipes from YouTube, TikTok and Instagram videos using OpenAI. You paste a video URL and it downloads, transcribes and builds the recipe — [GitHub release v3.13.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.13.0)
- Implementation: yt-dlp download plus configured transcription provider (OpenAI whisper-1 or compatible) — [GitHub release v3.13.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.13.0); press coverage: "Mealie can now import recipes straight from YouTube and TikTok" — [daily.dev](https://daily.dev/posts/mealie-can-now-import-recipes-straight-from-youtube-and-tiktok-and-my-meal-planning-just-got-weird-dyeqrcvzz)
- Reliability: community reports say Mealie pins an older yt-dlp in-process, so TikTok breaks while YouTube keeps working. Users run the external "social-to-mealie" instead — [mlgaard.dk](https://mlgaard.dk/en/blog/unraid-social-to-mealie-recipes), [social-to-mealie-plus](https://github.com/MaitreKuc/social-to-mealie-plus). Earlier user request for Facebook Reel import — [Mealie discussion #6015](https://github.com/mealie-recipes/mealie/discussions/6015)

**Tandoor**
- No native video import confirmed. Community tools: reel-to-tandoor sends caption plus transcript to Tandoor's own AI import, which is rate-limited (default 60/hour per user) — [reel-to-tandoor](https://github.com/1Solon/reel-to-tandoor); pick-a-recipe (Whisper transcription + LLM, some forks add vision for on-screen text, uploads to Tandoor/Mealie) — [pick-a-recipe](https://github.com/TheUnlimited64/pick-a-recipe); recipe-ingest (Claude, marks estimated amounts) — [recipe-ingest](https://github.com/TylerConlee/recipe-ingest); tandoor-import-web (YouTube only if subtitles exist) — [tandoor-import-web](https://github.com/fve23/tandoor-import-web)
- Instagram downloads in these tools often need browser cookies from a logged-in session — [pick-a-recipe](https://github.com/TheUnlimited64/pick-a-recipe)

**Mela**
- App Store changelog: the web importer "now supports extracting recipes from video descriptions on YouTube, TikTok and Instagram". Version note "2.5 22/01/2025". Users are advised to verify the ML-extracted recipe. On-device ML importer — [App Store: Mela iOS](https://apps.apple.com/us/app/mela-recipe-manager/id1548466041), [App Store: Mela Mac](https://apps.apple.com/us/app/mela-recipe-manager/id1568924476); tutorial — [ScreenCastsOnline](https://www.screencastsonline.com/tutorials/lifestyle/tip-mela-update)
- Reads only what the creator wrote, not audio or frames, so "full recipe in the video" posts fail — [Pluck: Paprika vs Mela](https://pluckrecipes.com/blog/paprika-vs-mela/) (competitor source)

**Pestle**
- Jul 2024: Pestle can save recipes from Instagram Reels using on-device AI — [TechCrunch, 8 Jul 2024](https://techcrunch.com/2024/07/08/pestles-app-can-now-save-recipes-from-reels-using-on-device-ai/)
- 25 Nov 2024: TikTok import. On-device ML "analyzes the video's caption where creators usually list their ingredients and instructions" — [TechCrunch, 25 Nov 2024](https://techcrunch.com/2024/11/25/pestle-recipe-app-can-now-save-dishes-from-tiktok)
- Own site: "on-device AI reads the caption, parses the ingredient list and steps… original video link kept intact" — [pestleai.com](https://pestleai.com/)
- iPhone-only — [WILX, Dec 2024](https://www.wilx.com/2024/12/12/what-tech-app-day-pestle/)
- Pricing: Free with 15-recipe limit, Pro $24.99/yr — [Pestle Pro page](https://pestlechef.app/pro); $2.99/mo, $24.99/yr, 14-day trial, lifetime $39.99 — [bestfreemealplanningapp.com](https://bestfreemealplanningapp.com/best-recipe-apps/); lifetime $49.99 per another guide — [Peel vs Pestle](https://trypeel.app/blog/peel-vs-pestle) (conflict unresolved). Rating 4.7★ / 1.9K (single Nov 2026 guide; exact page among those cited not isolated)

**Recipe Keeper (Tudorspan)**
- Instagram and TikTok import since v3.41.1 (Oct 2024). Appears to work from post text. "Recipe Keeper doesn't use AI." YouTube and Facebook not supported — [Pluck vs Recipe Keeper](https://pluckrecipes.com/blog/pluck-vs-recipe-keeper/) (competitor); YouTube not listed — [ReelsMeals](https://reelsmeals.com/compare/recipe-keeper)
- Caution: many unrelated App Store apps use the name "Recipe Keeper" (CookBook – Recipe Keeper, RecipeSnap, Plum, etc.) with AI social import claims. Don't confuse them with Tudorspan's app — [App Store: CookBook - Recipe Keeper](https://apps.apple.com/us/app/recipe-keeper-cookbook/id1073341917)

**Copy Me That**
- Chrome Web Store user review (Jan 2026): extension can get recipes "now even instagram and facebook video pages when text is on screen" — [Chrome Web Store reviews](https://chromewebstore.google.com/detail/copy-me-that/lgjinjcobiflbbnhenlfkcjpeeacklfl/reviews)
- Does not promise turning a TikTok/IG video into a written recipe — [RecipeVault](https://recipe-vault.io/copy-me-that-alternatives); Reel import rated "Limited" — [ReciBites](https://recibites.app/compare/copy-me-that); imports IG posts when the recipe is in the caption or an image — [InnerBuddies](https://www.innerbuddies.com/blogs/gut-health/best-free-recipe-apps)
- Free tier 40 recipes. Membership $0.99/mo, $12/yr, lifetime option — [RecipeVault](https://recipe-vault.io/copy-me-that-alternatives)

**Samsung Food (ex-Whisk)**
- Rebrand from Whisk to Samsung Food on 30 Aug 2023. Samsung bought Whisk in 2019 — [9to5Google](https://9to5google.com/2023/08/30/whisk-samsung-food-app-rebrand/)
- IFA 2024: Food+ Vision AI reads ingredients from photos into a Food List synced to Family Hub, plus "Search with your Food List" — [Samsung Newsroom](https://news.samsung.com/global/upgraded-samsung-food-raises-the-bar-for-food-experiences-at-ifa-2024)
- v2.46.0 (~Aug 2025): snap & save recipes from cookbook photos, handwritten notes or screenshots. Food+ feature, reportedly 3 free saves — [SammyGuru](https://sammyguru.com/samsung-food-app-now-lets-you-add-recipes-from-photos/), [SamLover](https://samlover.com/2025/08/03/samsung-food-just-received-the-ability-to-snap-save-recipes-via-the-latest-update/)
- Official social documentation describes **creators** linking from social bios to their recipes on Samsung Food, not users extracting arbitrary videos — [Samsung Food Support](https://support.samsungfood.com/hc/en-us/articles/18588347596692-How-Creators-Can-Link-From-Social-Channels-to-Recipes-on-Samsung-Food)
- Hands-on test (web URL import): works best when the creator publishes a full written recipe on a linked page. Mobile share extension untested — [CookBook Manager](https://cookbookmanager.com/post/best-apps-to-save-recipes-from-tiktok); contradicted by claims that its AI "figures out what is being said or shown in the video" — [Honeydew News](https://honeydew-news.ghost.io/best-apps-saving-recipes-social-media/), and by tables saying no social import — [Nutrola](https://nutrola.app/en/blog/best-apps-import-recipes-tiktok-youtube-2026); less consistent than AI-first importers when the recipe is only in the video — [FoodiePrep](https://www.foodieprep.ai/blog/best-apps-for-saving-recipes-from-social-media)
- Food+ pricing $6.99/mo or $59.99/yr — [AIBase](https://news.aibase.com/news/11448); Food+ ≈ $60/yr, Vision AI calorie estimates only on Galaxy devices — [MealThinker](https://mealthinker.com/blog/samsung-food-alternative)
- App Store: Smart Cook Mode gives AI step-by-step instructions, including for third-party website recipes — [App Store: Samsung Food](https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674)
- Ratings (blog figures): App Store ~4.8★ with ~6.4K ratings, Google Play ~3.8M installs at 4.5★ — [AppBrain ranking](https://www.appbrain.com/stats/google-play-rankings/top_grossing/food_drink/us), [Eat This Much blog](https://blog.eatthismuch.com/best-meal-planning-apps/) (exact page attribution not isolated)
- A separate site "Whisk: Recipe Keeper & Planner" (trywhisk.com) advertises pasting TikTok, Instagram, YouTube Shorts, Pinterest and Facebook links. Its relation to Samsung is unclear (Samsung's old Whisk domain redirected to samsungfood.com in 2023) — [trywhisk.com](https://trywhisk.com/)

**Cookpad**
- "Recipe Scrap" launched 19 Mar 2026 (Japan): AI extracts recipes from links on Instagram, X, TikTok and other sites into the app. Immediate backlash from recipe creators, who said users can read their recipes without visiting the original post. Platform ToS often prohibit scraping — [KKM-Mako blog](https://kkm-mako.com/en/blog/articles/cookpad-recipe-scrap-controversy/) (secondary)
- Global Cookpad: share from TikTok/Instagram to Cookpad or paste a link via "Import from social media". It saves ingredients, steps and images, not just a link — [Cookpad blog US](https://blog.cookpad.com/us/cookpad-recipe-import-feature-save-recipes-from-anywhere/), [Cookpad blog IN](https://blog.cookpad.com/in/import-recipes-from-any-website-with-cookpads-one-click-import), [App Store: Cookpad](https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633)

**Kitchen Stories**
- "Kitchen Stories Plus users can save recipes from Instagram, food blogs, or any website". Reverse-trial users get up to 6 imports — [Kitchen Stories Recipe Importer](https://pages.kitchenstories.com/en/recipe-importer)
- Plus pricing varies: €7.99/mo, €39.99 or €79.99/yr; import iOS-only — [Superkitchen comparison](https://getsuperkitchen.com/en/blog/save-recipes-from-instagram-apps/); App Store IAPs $6.99 / $79.99 / sale $34.99 — [App Store: Kitchen Stories](https://apps.apple.com/app/kitchen-stories/id771068291); feature described as new in Dec 2025 — [The Apple Post](https://www.theapplepost.com/2025/12/20/69626/app-picks-kitchen-stories-easy-recipes/)

**AnyList**
- No documented social import. Imports from popular websites: 5 on free, unlimited with Complete — [AnyRecipe compare](https://www.anyrecipe.app/compare/anyrecipe-vs-anylist)
- Test 16–18 Nov 2026: AnyList errored on both test videos and saved no carousel recipes — [Deglaze](https://www.deglaze.app/compare/best-apps-to-save-recipes-from-instagram-tiktok) (competitor, small sample)
- Community workaround userscript pipes IG captions into AnyList — [GitHub klept0/Instagram-Recipe-to-AnyList](https://github.com/klept0/Instagram-Recipe-to-AnyList)
- ~82K ratings at 4.9★ (blog figure; another blog claims 200K+, conflicting) — [Vima Fitness](https://www.vimafitness.com/blog/anylist-vs-paprika/)

**Crouton**
- Acquired by Combustion (smart-thermometer startup of ChefSteps co-founder Chris Young). Developer Devin Davies (New Zealand) leads Crouton and the Combustion app. Apple Design Award 2024 (Interaction) — [The Spoon](https://thespoon.tech/combustion-acquires-award-winning-recipe-app-crouton-appoints-crouton-developer-as/)
- No Instagram/TikTok import listed. Imports schema.org JSON-LD web recipes, photos, PDFs, text and OCR cookbook scans. "Smart Import" AI is in the Discover subscription — [App Store: Crouton](https://apps.apple.com/app/crouton/id1461650987), [Combustion support: Crouton import guide](https://combustioninc.gorgias.help/en-US/crouton-recipe-import-troubleshooting-guide-7701731), [AnyRecipe](https://www.anyrecipe.app/blog/crouton-alternative)

**SideChef**
- B2B page lists a "Social Link Converter – coming soon: Drop in the URL of your social video (TikTok, Instagram, YouTube), and we'll automatically…" — [SideChef Business](https://www.sidechef.com/business/recipe-platform/sidechef-solutions)
- Consumer app: cannot paste a TikTok/YouTube URL. Recipe Clipper is for web pages — [RecipeScan comparison](https://recipescannerapp.com/blog/recipescan-vs-mealime-sidechef.html)

**Grocery retailers / platforms**
- Instacart: select TikTok creators can embed a "See Recipe" shoppable button and earn payouts tied to engagement and orders. Instacart planned custom shoppable recipes for creators — [Grocery Dive](https://www.grocerydive.com/news/instacart-taps-into-creator-generated-recipes-to-expand-shoppable-content/620536/), [MSPowerUser](https://mspoweruser.com/instacarts-shoppable-recipes-lets-you-order-the-ingredients-of-your-fave-food-videos-and-posts/)
- Walmart: "Trending on TikTok" section with key ingredients, not an import tool — [Specialty Food News](https://www.specialtyfood.com/news-media/news-features/specialty-food-news/tiktok-trends%E2%80%99-ripple-effects/)
- Third-party apps (Sundae, ReadyGoCook) import from TikTok/IG/YouTube and build Instacart carts — [Sundae](https://www.sundaefoods.com/), [ReadyGoCook](https://ready-gocook.com/)

**Google / Apple**
- Gemini uses a YouTube video's captions to generate its responses — [PhoneArena](https://phonearena.com/news/skip-youtube-ads-video-gemini-summarize_id161891); developers show Gemini 2.5 Pro turning a YouTube URL into a structured recipe — [Medium walkthrough](https://medium.com/@joshua_e_k/generating-recipe-blog-posts-from-youtube-videos-using-google-gemini-ai-2f59a7bc79b8)
- No Apple Notes/Safari/Visual Intelligence recipe-from-video feature found (search returned nothing)

**Yummly**
- Whirlpool shut Yummly down on 20 Dec 2024, after laying off the team in April 2024. No bulk export. yummly.com redirects to KitchenAid — [MealThinker](https://mealthinker.com/blog/yummly-alternative), [Capseta](https://capseta.app/guides/yummly-alternative/), [Wikipedia](https://en.wikipedia.org/wiki/Yummly)

### Inferences
- The incumbent wave came in three phases: (1) 2024–early 2025, caption parsing (Pestle Jul/Nov 2024, Recipe Keeper Oct 2024, Mela Jan 2025). (2) 2026, real audio/vision processing reaches mainstream incumbents (Plan to Eat Mar 2026, Mealie v3.13, Paprika 4 Nov 2026). (3) Community/aggregator players add social scraping (Cookpad Mar 2026). By the end of 2026, "share a Reel, get a recipe" is becoming table stakes, not a differentiator.
- Paprika 4 (6 Nov 2026) is the most significant change. The best-known paid recipe manager went free-to-download with a cheap $14.99/yr intro Premium that includes transcript-based video extraction, which directly undercuts AI-native importers on price.
- Companies with the biggest distribution (Samsung Food, AnyList, Kitchen Stories) have not shipped robust video understanding. They rely on captions and linked pages, which is a gap a new entrant can exploit, at least for now.

### Gaps
- No primary-source launch date for Mealie v3.13.0. Exact date of Plan to Eat's audio/vision feature inside March 2026 not captured.
- Cooklist, Tasty (BuzzFeed), BigOven, Mealime, Umami, Recipe Box, Notion templates: no evidence found of social-video import. Searches returned nothing on these apps, which is not proof of absence.
- Samsung Food: no official Samsung documentation of user-side TikTok/IG video extraction found. Sources conflict.
- Cookpad "Recipe Scrap" launch date comes from one secondary blog, not Cookpad's own press release.
- Company HQ/country for Mela, Pestle, Copy Me That, AnyList, Plan to Eat and Recipe Keeper not verified in this session (fetch was blocked).

## Q2. Do they really process the video (speech/on-screen text) or just parse the caption? How reliable is it per user reviews?

### Takeaway
Most incumbents only parse the caption/description or follow the linked recipe page. That fails on the very common "recipe in the video" TikToks/Reels. Only Plan to Eat (Whisper-style transcription + vision OCR, desktop, IG/FB), Paprika 4 (transcript) and Mealie (yt-dlp + Whisper) process the video itself. Reliability evidence is thin and mostly from biased competitor tests: AnyList and Samsung Food fail or work inconsistently, and download-based approaches break on TikTok/Instagram anti-scraping.

### Cited Findings
- Caption-only by design: Pestle ("on-device ML analyzes the video's caption") — [TechCrunch](https://techcrunch.com/2024/11/25/pestle-recipe-app-can-now-save-dishes-from-tiktok); Mela ("extracting recipes from video descriptions") — [App Store: Mela](https://apps.apple.com/us/app/mela-recipe-manager/id1548466041); Recipe Keeper (post text, no AI) — [Pluck](https://pluckrecipes.com/blog/pluck-vs-recipe-keeper/)
- On TikTok/Reels the recipe is often spoken or shown on screen while the caption says "full recipe in the video", so description-based import "has nothing to work with" — [Pluck: Paprika vs Mela](https://pluckrecipes.com/blog/paprika-vs-mela/) (competitor); if quantities are only spoken or shown on screen, the app must read the video itself — [Fixnotes](https://fixnotes.app/blog/save-tiktok-recipes/)
- Real video processing: Plan to Eat transcribes audio and uses AI vision for on-screen text (desktop, Mar 2026). Fails on music-only reels — [Plan to Eat blog](https://www.plantoeat.com/blog/2026/03/whats-new-at-plan-to-eat-march-2026/); Paprika extracts from the video's transcript when there is no link — [App Store: Paprika 4](https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868); Mealie downloads and transcribes — [Mealie v3.13.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.13.0)
- Reliability: AnyList errored on 2/2 test videos (Nov 2026) — [Deglaze](https://www.deglaze.app/compare/best-apps-to-save-recipes-from-instagram-tiktok); Samsung Food is "less consistent than AI-first importers when a recipe lives only in the video" — [FoodiePrep](https://www.foodieprep.ai/blog/best-apps-for-saving-recipes-from-social-media); Samsung Food YouTube captions work, other platforms "hit-or-miss" — summary of 2026 review sources incl. [Nutrola](https://nutrola.app/en/blog/best-apps-import-recipes-tiktok-youtube-2026)
- Technical fragility: Mealie's pinned yt-dlp breaks on TikTok while YouTube works — [mlgaard.dk](https://mlgaard.dk/en/blog/unraid-social-to-mealie-recipes); Instagram downloads need logged-in cookies — [pick-a-recipe](https://github.com/TheUnlimited64/pick-a-recipe); Instagram captions are sometimes hidden behind login, so users have to paste text — [search summary of Memotaste/others](https://memotaste.com/en/tools/import-recipe-from-video)
- Mela advises users to "briefly verify the extracted recipe for accuracy" (ML importer) — [App Store: Mela](https://apps.apple.com/us/app/mela-recipe-manager/id1548466041)
- Paprika metering ("use is limited") points to real per-import AI/transcription cost — [Paprika News](https://www.paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/)
- Legal/ethical risk: Cookpad's AI scraping of creator posts drew creator backlash, and platform ToS often prohibit automated collection — [KKM-Mako](https://kkm-mako.com/en/blog/articles/cookpad-recipe-scrap-controversy/)

### Inferences
- Video-level understanding (ASR + on-screen OCR/vision + caption fusion) is still the clear differentiator against most incumbents. Only 2–3 mainstream incumbents have it, and Plan to Eat's is desktop-limited.
- Amount estimation for visual-only recipes (e.g., "amount estimated from video", as in recipe-ingest) and confidence flags could be a quality edge, since incumbents tell users to verify manually — [recipe-ingest](https://github.com/TylerConlee/recipe-ingest)
- Reliable video fetching (TikTok/IG anti-bot) is a major engineering and ToS risk for any entrant. Even incumbents fail here.

### Gaps
- No independent, large-sample accuracy benchmark across incumbents was found. Most "tests" come from competitor blogs with tiny samples (e.g., 2 videos).
- No App Store review mining done (fetch blocked), so user-sentiment evidence for Paprika 4's new transcript feature (launched 6 weeks ago) is missing.
- Language support for transcription (e.g., German-language videos) not documented for any incumbent.

## Q3. How do they monetize it (is it a paid/premium feature)?

### Takeaway
Social/AI import is almost always gated behind a subscription or a free-tier quota, because it costs money per import. Examples: Paprika Premium ($14.99/yr intro, metered), Kitchen Stories Plus (6 trial imports), Pestle Pro ($24.99/yr), Samsung Food+ ($59.99/yr, photo import), Crouton Discover (Smart Import). Plan to Eat is subscription-only. Mela (one-time purchase, on-device) and Mealie/Tandoor (free, bring your own API key) are the exceptions.

### Cited Findings
- Paprika 4: free app. Social import requires Premium ($14.99/yr intro, 7-day trial) plus an account, and usage is limited — [Paprika News](https://www.paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/)
- Samsung Food: core free. Food+ $6.99/mo or $59.99/yr. Snap & save is Food+ only (3 free) — [AIBase](https://news.aibase.com/news/11448), [SammyGuru](https://sammyguru.com/samsung-food-app-now-lets-you-add-recipes-from-photos/); one source says the free tier has a fixed allowance of social imports and unlimited needs premium (allowance size not given) — [summary of 2026 comparison sources, e.g. Pntrypal](https://pntrypal.com/blog/best-apps-to-save-recipes-from-social-media)
- Kitchen Stories: importer is Plus-only, reverse trial capped at 6 imports — [Kitchen Stories](https://pages.kitchenstories.com/en/recipe-importer)
- Pestle: free up to 15 recipes. Pro $2.99/mo, $24.99/yr, lifetime $39.99–49.99 — [Pestle Pro](https://pestlechef.app/pro), [bestfreemealplanningapp.com](https://bestfreemealplanningapp.com/best-recipe-apps/)
- Crouton: Smart Import (AI) is part of the Discover subscription — [Combustion support](https://combustioninc.gorgias.help/en-US/crouton-recipe-import-troubleshooting-guide-7701731)
- Copy Me That: free up to 40 recipes. $0.99/mo, $12/yr, or lifetime — [RecipeVault](https://recipe-vault.io/copy-me-that-alternatives)
- AnyList: 5 web imports free, unlimited with Complete (no social) — [AnyRecipe](https://www.anyrecipe.app/compare/anyrecipe-vs-anylist)
- Plan to Eat: 14-day trial, no free plan — [Pntrypal](https://pntrypal.com/blog/best-apps-to-save-recipes-from-social-media)
- Mealie: open source. Video import needs the user's own OpenAI(-compatible) key — [Mealie v3.13.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.13.0)
- Instacart: monetizes via commerce (shoppable "See Recipe" on TikTok, creator payouts tied to orders) — [Grocery Dive](https://www.grocerydive.com/news/instacart-taps-into-creator-generated-recipes-to-expand-shoppable-content/620536/)

### Inferences
- Market price anchor for "video → recipe" inside an incumbent is now **~$15–60/yr**, with Paprika at the low end. AI-native entrants charging much more will be compared unfavorably.
- Cost-driven gating (quotas, metering) is universal for server-side AI. On-device caption parsing (Mela, Pestle) is cheap but low quality. An entrant needs either an efficient pipeline (on-device ASR / cheap models) or commerce revenue (grocery affiliate à la Instacart) to sustain a generous free tier.

### Gaps
- Plan to Eat, Recipe Keeper, Cookpad Premium and Mela exact current prices not verified (fetch blocked).
- No data on conversion rates or how much social import drives subscriptions for any incumbent.

## Q4. Which incumbents are strongest threats for a new entrant?

### Takeaway
Biggest threats: **Paprika 4** (huge loyal user base, now free + cheap Premium with transcript extraction, all platforms), **Samsung Food** (scale, free, Samsung device/fridge distribution, could upgrade its weak video import any time), **Cookpad** (huge global recipe community, already scraping social posts with AI) and **Plan to Eat** (best real video AI among incumbents, but desktop-limited and English-only). For the German market, **Kitchen Stories** (Berlin) is the incumbent to watch: it has a Plus importer but no confirmed video AI. Platform players (Google Gemini on YouTube captions, Instacart's TikTok integration) are a structural longer-term risk.

### Cited Findings
- Paprika 4: free on all platforms, Premium $14.99/yr intro with TikTok/IG/FB/YouTube import and transcript extraction — [Paprika News](https://www.paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/), [App Store](https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868). Large installed base (~54K iOS ratings at 4.9★, blog figure) — [Remy](https://www.remyapp.io/blog/the-best-paprika-app-alternatives-in-2026-ranked)
- Samsung Food: free core app, ~3.8M Play installs (blog figure), Family Hub fridge integration, Vision AI and photo import already shipped — [Samsung Newsroom](https://news.samsung.com/global/upgraded-samsung-food-raises-the-bar-for-food-experiences-at-ifa-2024), [SammyGuru](https://sammyguru.com/samsung-food-app-now-lets-you-add-recipes-from-photos/)
- Plan to Eat ships audio transcription + vision (Mar 2026) and explicitly positions against ReciMe (Aug 2026 blog) — [Plan to Eat Mar 2026](https://www.plantoeat.com/blog/2026/03/whats-new-at-plan-to-eat-march-2026/), [Plan to Eat Aug 2026](https://www.plantoeat.com/blog/2026/08/is-recime-worth-it-what-the-reviews-dont-tell-you/)
- Cookpad: AI social import (Recipe Scrap, Mar 2026) plus global "Import from social media" — [Cookpad blog](https://blog.cookpad.com/us/cookpad-recipe-import-feature-save-recipes-from-anywhere/), [KKM-Mako](https://kkm-mako.com/en/blog/articles/cookpad-recipe-scrap-controversy/)
- Kitchen Stories: Plus importer for Instagram/blogs/websites, € pricing — [Kitchen Stories](https://pages.kitchenstories.com/en/recipe-importer), [Superkitchen](https://getsuperkitchen.com/en/blog/save-recipes-from-instagram-apps/)
- SideChef has announced a B2B "Social Link Converter" (coming soon), which could white-label the feature to retailers/brands — [SideChef Business](https://www.sidechef.com/business/recipe-platform/sidechef-solutions)
- Crouton now belongs to a hardware company (Combustion), so its roadmap may focus on probe integration rather than social import — [The Spoon](https://thespoon.tech/combustion-acquires-award-winning-recipe-app-crouton-appoints-crouton-developer-as/)
- Yummly's shutdown (Dec 2024) shows that corporate-owned recipe apps can disappear (no export), a trust angle for entrants — [MealThinker](https://mealthinker.com/blog/yummly-alternative)

### Inferences
- **Threat ranking (my judgment):** 1) Paprika 4. 2) Samsung Food (distribution, free; weak today but could catch up fast). 3) Cookpad (community + AI scraping, multi-country). 4) Plan to Eat (best tech, but niche/paid/US). 5) Kitchen Stories (German market, importer but caption-level). 6) Mela/Pestle/Recipe Keeper (caption-only, Apple-centric niche). Low threat: AnyList, Crouton, Copy Me That, SideChef (until its converter ships), Mealie/Tandoor (self-host niche, but they show that the tech is commoditized).
- Opportunity for a new (German) entrant: (a) true multimodal extraction (speech + on-screen text + caption) on **mobile**, (b) robust TikTok support (incumbents' weakest link), (c) **German-language** videos and units (no incumbent documents German ASR quality), (d) creator-friendly attribution/linking to avoid Cookpad-style backlash, (e) export/portability to counter the "Yummly risk".
- Platform risk: Gemini already reads YouTube captions, and Apple/Google could add "save recipe from video" at the OS level. That would commoditize the core feature, so differentiation should come from the downstream workflow (planning, shopping, nutrition, German grocery integration).

### Gaps
- German language support of incumbents (Paprika, Samsung Food, Mela, Pestle, AnyList, Plan to Eat, Cookpad) not verified. App Store language lists could not be fetched. Kitchen Stories being Berlin-based is background knowledge, not re-verified this session.
- No public MAU/user counts for incumbents found (only install/rating proxies from blogs).
- German-market incumbents (Chefkoch, Cookidoo, etc.) are deliberately out of scope here (covered by another researcher).
