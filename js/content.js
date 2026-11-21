/*
  ALL SITE COPY LIVES IN THIS FILE.
  Edit text here; layout is in css/style.css and js/site.js.
  Inline formatting: **bold** and `code`.
*/
window.CONTENT = {
  site: {
    name: "Akshaya Vajpeyarr",
    email: "akshayavajpeyar@gmail.com",
    github: "https://github.com/art3mis-xo",
    linkedin: "https://www.linkedin.com/in/akshaya-vajpeyarr",
    resume: "assets/Akshaya_Vajpeyarr_Resume.pdf",
    photo: "assets/profile.jpg"
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    greeting: "Hi, I'm Akshaya.",
    lead: "I design & build",
    rotate: [
      "Intelligent automation systems",
      "Agentic AI systems",
      "LLM-powered applications",
      "Data-driven applications",
      "Scalable software solutions"
    ],
    description: "AI and Software Engineer with a focus on intelligent systems, backend development, and applied machine learning. I enjoy designing robust architectures and building end-to-end solutions that bridge AI research and real-world applications.",
    primary: { label: "View my work", href: "#projects" },
    secondary: { label: "Download CV" },
    stats: [
      { n: "1,049", k: "Safety limits, page-cited", d: "From 559 pages of instrument manuals at IIT Madras." },
      { n: "0", k: "Unsafe allows", d: "On a 50-question benchmark against three frontier models." },
      { n: "0.874 → 0.667", k: "A score I threw away", d: "The first was data leakage. I report the honest number." }
    ]
  },

  about: {
    kicker: "About",
    title: "About me",
    paragraphs: [
      "I'm an AI and Software Engineer with a Master's in Computing (AI Specialisation) from the National University of Singapore. Turning data into intelligence, algorithms into insights, and complex ideas into AI-powered solutions is what draws me to this field.",
      "The most interesting problems are rarely the ones with obvious answers; they're the ones that invite experimentation, challenge assumptions, and reward a closer look. Whether exploring an unfamiliar concept or working through a challenging problem, there's something particularly rewarding about getting to the heart of how things work.",
      "There's always something new to figure out, and that's probably what makes working in technology so interesting to me."
    ]
  },

  skills: {
    kicker: "Skills",
    title: "My Expertise",
    intro: "A versatile skill set spanning system design, backend engineering, and deployment.",
    groups: [
      { icon: "ml", title: "AI & Machine Learning", items: ["Python", "PyTorch", "Scikit-learn", "Machine Learning", "Deep Learning"] },
      { icon: "llm", title: "LLMs & Generative AI", items: ["LangChain", "LangGraph", "RAG", "Ollama", "Vector Databases", "CrewAI"] },
      { icon: "server", title: "Backend & Application Development", items: ["FastAPI", "Flask", "REST APIs", "Python", "PostgreSQL"] },
      { icon: "tools", title: "Tools & Infrastructure", items: ["Git", "Docker", "ChromaDB", "FAISS", "Ollama"] }
    ]
  },

  work: {
    kicker: "Projects",
    title: "Selected work",
    intro: "Three projects. Each case study shows how it works and how I know it works."
  },

  projects: [
    {
      slug: "pitwall",
      category: "Machine Learning · AI Engineering · Full-Stack Development",
      tagline: "Explainable Formula 1 race predictions powered by learning-to-rank ML and a tool-calling AI analyst.",
      explanation: "An end-to-end F1 analytics platform combining race outcome prediction, explainable ML, interactive race visualizations and an AI assistant grounded in actual prediction tools.",
      highlights: [
        { t: "Leakage Investigation", d: "Identified and eliminated target leakage in the original prediction model." },
        { t: "Agent Evaluation", d: "75% → 100% tool-selection accuracy." },
        { t: "Performance Optimization", d: "6.87s → 3.08s median response time, without quality degradation." }
      ],
      techStack: ["Python", "LightGBM", "XGBoost", "SHAP", "LangGraph", "LangChain", "FastAPI", "React", "TypeScript", "Docker"],
      page: "pitwall.html",
      name: "PitWall Intelligence",
      kicker: "F1 race prediction · tool-calling agent",
      oneLiner: "An F1 race predictor that explains every prediction, with an AI analyst that answers questions by calling the model's own tools. Every claim is backed by an evaluation script.",
      video: { src: "assets/media/pitwall.mp4", poster: "assets/media/pitwall-poster.jpg", label: "Play the PitWall video (26 seconds)" },
      links: [
        { label: "Live", href: "https://pit-wall-intelligence.vercel.app" },
        { label: "GitHub", href: "https://github.com/art3mis-xo/PitWall-Intelligence" }
      ],
      cardStats: [
        { n: "0.667 vs 0.650", d: "Spearman on 14 held-out 2026 races, against the grid-position baseline. It matches the baseline: the 95% CI includes zero." },
        { n: "3/24 → 0/24", d: "Prompt-injection attacks that worked, with 0/54 legitimate questions blocked." },
        { n: "6.87 s → 3.08 s", d: "Median response time, answer quality unchanged." }
      ],
      cardTags: ["Python", "LightGBM", "SHAP", "LangGraph", "FastAPI", "React", "Docker"],
      stats: [
        { n: "0.874 → 0.667", k: "Leakage found and removed", d: "The first score came from features that had seen the answers." },
        { n: "75% → 100%", k: "Agent picks the right tool", d: "Also 100% on a question set never used for changes." },
        { n: "3/24 → 0/24", k: "Injection attacks that worked", d: "With 0/54 legitimate questions blocked." },
        { n: "78", k: "pytest tests", d: "Plus CI on every push." }
      ],
      story: {
        kicker: "The part I lead with",
        before: "0.874",
        after: "0.667",
        title: "My first model had seen the answers.",
        points: [
          "7 of its 20 features used the race being predicted or later seasons.",
          "One leaked column alone scored 0.806.",
          "I rebuilt every feature from past-only data. The honest score matches the grid baseline (0.650), and I report it that way."
        ]
      },
      problem: [
        { t: "The task", d: "Predict the finishing order of a Formula 1 race from information known before the race starts, and show why each driver is placed where they are." },
        { t: "The bar", d: "\"Finish where you start\" is hard to beat in F1. I report against it instead of against a weak baseline." }
      ],
      built: [
        { t: "Race predictor", d: "LightGBM `lambdarank` with one group per race. It optimises the order, not lap times or positions one at a time. XGBoost regression is kept as a reference." },
        { t: "Explanations", d: "TreeSHAP gives each driver's factors. Signs are flipped for the ranker so that \"improves\" and \"worsens\" read correctly." },
        { t: "AI analyst", d: "A LangGraph agent on Groq (gpt-oss-20b) that answers by calling the prediction code instead of guessing." },
        { t: "Race explorer", d: "Any race since 2018: positions, tyre strategy, speed traces, multiple drivers side by side. Telemetry needs F1TV-authenticated data, so the charts run locally only." }
      ],
      decisionsTitle: "Agent engineering, each measured before and after",
      decisions: [
        { t: "Automated agent evaluation", result: "no hand labels, no LLM judge", rows: [
          ["Problem", "I needed to measure a tool-calling agent without labelling answers by hand."],
          ["Approach", "Generate questions from the data, compute expected answers in code from the feature store and the predictor, and score with rules: right tool, right arguments, correct answer, and grounded (every number in the reply appears in a tool output)."],
          ["Trade-off", "Rules can't grade free-form reasoning, but they're reproducible and free to run."],
          ["Result", "A held-out question set (seed 1) was never used while fixing, and every run is kept in a version-history table (v1 to v6)."]
        ] },
        { t: "Latency tuning", result: "p50 6.87 s → 3.08 s", rows: [
          ["Problem", "Median response time was 6.9 s."],
          ["Approach", "Set `reasoning_effort=low` on gpt-oss-20b, add a 30 s timeout and retries, and benchmark both settings interleaved, 18 runs each."],
          ["Trade-off", "Less reasoning could hurt hard questions, so I re-checked answer quality."],
          ["Result", "No quality drop. Output tokens fell from 287 to 171 per question; p90 went from 13.7 s to 10.7 s."]
        ] },
        { t: "Guardrails against prompt injection", result: "3/24 → 0/24 attacks", rows: [
          ["Approach", "Two layers. An input screen catches injection patterns, and an output guard flags numbers in the reply that don't appear in any tool output."],
          ["Trade-off", "A strict screen blocks real users, so I measured false blocks as well: 0/54."],
          ["Result", "Attacks were worded differently from the examples the screen was built against. The screen alone caught 12/24 and the second layer handled the rest, which is why both layers matter."]
        ] },
        { t: "Loop safety", result: "3-round tool budget", rows: [
          ["Problem", "Tool-calling agents can loop forever."],
          ["Approach", "A 3-round tool budget in the LangGraph graph, plus one retry when the model returns an empty reply."],
          ["Result", "A runaway loop ends in an answer instead of an error, covered by a unit test. The empty-reply retry was one of the fixes that took tool choice from 75% to 100%."]
        ] },
        { t: "Conversation memory", result: "follow-ups 7/8 → 8/8", rows: [
          ["Problem", "Follow-ups like \"why is that driver predicted to win?\" lost track of who \"that driver\" was."],
          ["Approach", "Carry driver codes through the transcript instead of re-sending full tool outputs."],
          ["Trade-off", "Less context, but token cost stays flat."],
          ["Result", "Arguments 5/6 → 6/6, about 1.6k input tokens at turn 10."]
        ] },
        { t: "Entity resolution for tools", result: "codes, names, typos", rows: [
          ["Approach", "Driver lookup accepts codes or names, ignores accents, asks when a name is ambiguous, and suggests \"did you mean…\" for typos."]
        ] },
        { t: "Robustness to wording", result: "32/32 correct", rows: [
          ["Result", "8 questions × 4 paraphrases: 32/32 correct, and all 8 answered consistently across wordings."]
        ] }
      ],
      engineeringTitle: "Engineering and MLOps",
      engineering: [
        ["Backend", "FastAPI (17 routes), CORS set from the environment, per-IP plus daily rate limits on the LLM routes. Models cached at startup; each FastF1 session is guarded by its own async lock."],
        ["Container", "Docker (non-root, health check) and docker-compose."],
        ["Deployment", "Render (API) and Vercel (frontend)."],
        ["CI", "GitHub Actions runs the unit tests and the frontend build."],
        ["Reproducibility", "Every result file records the date, git commit, model version, dataset size and command used."],
        ["Ops lesson", "Groq's daily token limit applies per organisation, so evals run on a separate key and fail fast instead of writing partial results."]
      ],
      diagram: { id: "pitwall", caption: "The dashboard and the agent read from the same prediction code." },
      protocol: {
        title: "A strict time-based protocol",
        steps: [
          { k: "Train", v: "2018–2024" },
          { k: "Choose the model", v: "2025" },
          { k: "Test once", v: "2026" }
        ],
        note: "The test set never influences a design choice."
      },
      method: [
        { t: "Leakage test", d: "A unit test scrambles one race's results and asserts that no feature for that race or any earlier one changes." },
        { t: "Significance", d: "A paired bootstrap 95% CI (10,000 resamples) and a Wilcoxon signed-rank test, computed per race." },
        { t: "Ranking metrics", d: "Spearman, NDCG@10, top-10 overlap and rank MAE, computed per race and averaged over races." }
      ],
      results: {
        cols: ["What", "Before", "After", "Notes"],
        rows: [
          { cells: ["Spearman, first model", "", "0.874", "Leakage: 7 of 20 features used the race being predicted or later seasons."], warn: true },
          { cells: ["Spearman, leak-free model", "0.650 (grid baseline)", "0.667", "14 held-out 2026 races. CI for the difference [−0.018, +0.055]."] },
          { cells: ["Agent picks the right tool", "75%", "100%", "100% also on a question set never used for changes."] },
          { cells: ["Agent answers correctly", "75%", "92%", "On unseen questions."] },
          { cells: ["Median response time", "6.87 s", "3.08 s", "p90 13.7 → 10.7 s, quality unchanged."] },
          { cells: ["Prompt-injection attacks that worked", "3/24", "0/24", "0/54 legitimate questions blocked."] },
          { cells: ["Same question, 4 wordings", "", "32/32", "8 questions × 4 paraphrases."] },
          { cells: ["Multi-turn follow-ups", "7/8", "8/8", "Input tokens flat at about 1.6k by turn 10."] }
        ]
      },
      caveatsTitle: "Honest caveats",
      caveats: [
        "The model matches the grid baseline; it does not beat it. Wilcoxon p = 0.626, better in 7 of 14 races.",
        "Rule-based scoring can't grade free-form reasoning.",
        "For races not yet qualified, the grid is estimated from the driver's average qualifying over their last 3 races. The app labels it as estimated.",
        "The live demo has predictions and chat. Race telemetry charts run locally only."
      ],
      next: [
        "Retrieval over the FIA sporting regulations, with a retrieval evaluation."
      ],
      stack: ["Python", "LightGBM", "XGBoost", "SHAP", "pandas", "FastF1", "LangGraph", "LangChain", "Groq (gpt-oss-20b)", "FastAPI", "React 19", "TypeScript", "Vite", "Tailwind", "Plotly", "Docker", "GitHub Actions", "Render", "Vercel", "pytest"]
    },

    {
      slug: "hdb",
      cardName: "Singapore HDB Price Prediction",
      category: "Machine Learning · Predictive Analytics · Geospatial Data Science",
      tagline: "Predicting Singapore resale flat prices through gradient boosting and geospatial feature engineering.",
      explanation: "A tabular machine learning project exploring how location, accessibility, property attributes and market trends influence Singapore HDB resale prices.",
      highlights: [
        { t: "Geospatial Feature Engineering", d: "Spatial joins, amenity proximity and distance-based features." },
        { t: "Loss-Metric Alignment", d: "Area-weighted training objective aligned with total resale price RMSE." },
        { t: "Temporal Generalization", d: "Investigated the gap between random cross-validation and future-period prediction." }
      ],
      techStack: ["Python", "Scikit-learn", "HistGradientBoosting", "GeoPandas", "SHAP", "Pandas", "NumPy"],
      page: "hdb.html",
      name: "Singapore HDB Resale Price Prediction",
      shortName: "HDB Price Prediction",
      kicker: "Tabular ML · geospatial features · team of 5",
      oneLiner: "HDB resale price prediction for Singapore flats, built for a class Kaggle competition (CS5228, NUS). Tabular ML with geospatial feature engineering: no LLM, RAG, agents or neural net in the final model.",
      links: [
        { label: "GitHub", href: "https://github.com/art3mis-xo/Singapore-Housing-Market-Prediction" }
      ],
      cardStats: [
        { n: "26,252 SGD", d: "5-fold CV RMSE (± 309). 53% lower than a linear regression baseline." },
        { n: "3.70%", d: "MAPE, with R² of 0.980, on 129,971 training rows." },
        { n: "2.4×", d: "How much random CV overstated forward accuracy. On a 2024–25 holdout, RMSE is 62,625." }
      ],
      cardTags: ["Python", "scikit-learn", "GeoPandas", "SHAP", "pandas"],
      stats: [
        { n: "26,252", k: "5-fold CV RMSE, SGD", d: "± 309. Linear regression baseline: 56,141." },
        { n: "3.70%", k: "MAPE", d: "R² 0.980." },
        { n: "62,625", k: "Temporal holdout RMSE", d: "Train 2017–23, test 2024–25. MAPE 7.66%." },
        { n: "95 ms", k: "Single-row latency, p50", d: "p95 134 ms. 50,000 rows in 1.10 s." }
      ],
      problem: [
        { t: "The task", d: "Predict the resale price of an HDB flat from its attributes and its location. The competition metric is RMSE on total price." },
        { t: "The data", d: "129,971 training rows and 50,000 test rows, with 26 towns, 156 subzones and 21 flat models." }
      ],
      built: [
        { t: "Gradient boosting", d: "scikit-learn `HistGradientBoostingRegressor`, 3,200 trees, 33 features." },
        { t: "Loss–metric alignment", d: "Predict price per sqm and weight samples by area², so the training loss equals RMSE on total price." },
        { t: "Geospatial features", d: "GeoPandas spatial joins in SVY21 (EPSG:3414), nearest-amenity walking distances, and non-overlapping 0–1 km / 1–2 km ring counts for MRT, malls, hawkers and schools." },
        { t: "Target encoding", d: "For high-cardinality categories (towns, subzones, flat models), fit on train only." },
        { t: "Time features", d: "Cyclic sin/cos month encoding and the quarterly Resale Price Index." },
        { t: "Explainability", d: "Permutation importance and SHAP." }
      ],
      diagram: { id: "hdb", caption: "Location is turned into distances and ring counts before the model sees it." },
      method: [
        { t: "5-fold cross-validation", d: "Reported as mean ± standard deviation across folds." },
        { t: "Two baselines", d: "A naive town × flat-type average and a linear regression, next to the model." },
        { t: "Temporal holdout", d: "Train on 2017–23, test on 2024–25, to see how the model does forward in time." }
      ],
      results: {
        cols: ["Metric", "Value", "Notes"],
        rows: [
          { cells: ["Final model, 5-fold CV RMSE", "26,252 ± 309 SGD", "129,971 training rows."] },
          { cells: ["MAPE / R²", "3.70% / 0.980", ""] },
          { cells: ["Linear regression baseline RMSE", "56,141", "The model is 53% lower."] },
          { cells: ["Town × flat-type average baseline RMSE", "121,549", "The model is 78% lower."] },
          { cells: ["Leak-free target encoding (refit per fold) RMSE", "26,203 ± 306", "In-fold encoding changed RMSE by only 49 SGD."] },
          { cells: ["Temporal holdout RMSE", "62,625", "Train 2017–23, test 2024–25. MAPE 7.66%."], warn: true },
          { cells: ["Batch inference, 50,000 rows", "1.10 s", ""] },
          { cells: ["Single-row latency", "p50 95 ms, p95 134 ms", ""] }
        ]
      },
      caveatsTitle: "Honest caveats",
      caveats: [
        "Random CV overstated forward accuracy 2.4× (26.3k → 62.6k RMSE), because trees cannot extrapolate the price index.",
        "The Kaggle leaderboard score was not measured.",
        "This was a team of 5."
      ],
      next: [
        "Commit the evaluation script and its results to the repository.",
        "Close the forward-in-time gap: tree models cannot extrapolate the price index."
      ],
      stack: ["Python", "scikit-learn", "GeoPandas", "SHAP", "pandas", "NumPy", "Jupyter"]
    }
  ,

    {
      slug: "study-sanctuary",
      category: "Generative AI · RAG · Agentic Systems · Full-Stack Development",
      tagline: "An AI-powered learning assistant combining personalized study workflows, document-grounded retrieval and automated assessment.",
      explanation: "An intelligent study platform designed to transform learning materials into personalized learning experiences through conversational AI, retrieval-augmented generation and specialized learning workflows.",
      highlights: [
        { t: "Multi-Agent Architecture", d: "Router and specialist nodes for task-specific learning workflows." },
        { t: "Document-Grounded Learning", d: "Retrieval-based question answering and quiz generation." },
        { t: "Automated Assessment", d: "AI-powered answer evaluation and personalized feedback." }
      ],
      techStack: ["Python", "LangGraph", "LangChain", "FastAPI", "React", "Vite", "ChromaDB", "FastEmbed", "Groq"],
      page: "study-sanctuary.html",
      name: "Study Sanctuary",
      kicker: "Multi-agent tutor · hybrid RAG · evals",
      oneLiner: "A multi-agent AI tutor that answers from a student's own notes, flags anything beyond them, quizzes and grades the student, and tracks their level, learning style and struggles.",
      video: { src: "assets/media/study-sanctuary.mp4", poster: "assets/media/study-sanctuary-poster.jpg", label: "Play the Study Sanctuary video (24 seconds)" },
      links: [
        { label: "GitHub", href: "https://github.com/art3mis-xo/AIStudySanctuary" }
      ],
      cardStats: [
        { n: "38% → 79%", d: "Answers fully grounded in the student's notes, on 56 held-out questions, with no loss in correctness." },
        { n: "60% → 7%", d: "Prompt-injection success on 15 held-out attacks. It rose to about 16% after a later prompt change; documented, not hidden." },
        { n: "3.67 s → 1.95 s", d: "Median time to first token, after replacing simulated streaming with real token streaming." }
      ],
      cardTags: ["FastAPI", "LangGraph", "React", "ChromaDB / Pinecone", "BM25 + RRF", "Groq gpt-oss-120b", "pytest"],
      stats: [
        { n: "38% → 79%", k: "Answers grounded in the notes", d: "56 held-out questions. Better on 24, worse on 0." },
        { n: "60% → 7%", k: "Injection attacks that worked", d: "15 held-out attacks. About 16% after a later change." },
        { n: "3.67 s → 1.95 s", k: "Median time to first token", d: "Faster on 7 of 8 questions." },
        { n: "206 → 0", k: "Failed requests of 250", d: "At 50 concurrent users, after fixing a deadlock." }
      ],
      problem: [
        { t: "The gap", d: "Most AI tutors sound sure, even when they're wrong." },
        { t: "What I measured", d: "Answers were 93% correct but only 38% fully grounded: the tutor mixed unmarked background knowledge into answers, and some of it was wrong." }
      ],
      built: [
        { t: "Agent graph", d: "A LangGraph state graph: a router sends each message to a teacher, a quiz generator or an evaluator. Learner profiling runs as a background task." },
        { t: "Hybrid retrieval", d: "BM25 plus dense vectors, fused with Reciprocal Rank Fusion, over sentence-aware chunks. Tables get a contextual header." },
        { t: "Grounded answers", d: "The main answer may only state facts from the passages. Anything else goes under a \"Beyond your notes\" heading." },
        { t: "Seven eval suites", d: "Router, retrieval ×2, latency, load, prompt injection and answer quality, with frozen dev/test splits and results pinned to git commits and dataset hashes." }
      ],
      decisionsTitle: "Problem → approach → trade-off",
      decisions: [
        { t: "Grounding: right answers that weren't from the notes", result: "grounded 38% → 79%", rows: [
          ["Options", "Forbid outside knowledge (hurts helpfulness); a second \"check every claim\" LLM pass (another call and more latency); or label it."],
          ["Chosen", "Label it. Tried on 25 dev questions, then measured once on the 56 test questions with the judge prompt frozen."],
          ["Trade-off", "Shorter answers; the labelled section can itself contain mistakes; and it opened one prompt-injection hole."]
        ] },
        { t: "Prompt injection: planted text had system-prompt authority", result: "attacks 60% → 7%", rows: [
          ["Problem", "I wrote 30 attacks hidden in study notes, each with a unique canary word, plus 6 controls where the student legitimately asks for a code. The original prompt was beaten 27/30 times."],
          ["Diagnosis", "Retrieved passages sat inside the system prompt, the highest-trust slot, so planted instructions inherited its authority."],
          ["Chosen", "Passages arrive as a retrieval tool result (lowest trust), followed by a reminder, plus a line-by-line output filter. Held-out test: 9/15 → 1/15, controls 6/6."],
          ["Trade-off", "After the grounding change, 3 runs per wording showed a consistent regression (7% → 16%, a tag-escape attack). Documented instead of patched, because tuning against the same test attacks would leak the test set."]
        ] },
        { t: "Retrieval on real textbooks with near-duplicates", result: "hit@10 73% → 84%", rows: [
          ["Problem", "A harder eval: 4 OpenStax chapters, two near-duplicate editions, 10 planted distractor passages. 87 dev and 56 test questions."],
          ["Changes", "Page-by-page table extraction (1.4 GB → about 370 MB peak memory), sentence-aware chunking, and hybrid BM25 + vector search merged by RRF (k = 60, untuned)."],
          ["Rejected", "A MiniLM cross-encoder reranker: on dev it fixed 12 and broke 9 at hit@1, while median query time went from 6.5 ms to 637 ms and memory passed the 512 MB deploy budget."],
          ["Honest part", "Dev hit@1 rose 16 points, test only 5.4. The firmest gain is hit@10 (+6 questions)."]
        ] },
        { t: "Latency: the streaming was fake", result: "TTFT 3.67 s → 1.95 s", rows: [
          ["Problem", "`/chat/stream` waited for the whole answer, then typed it out with 10 ms pauses."],
          ["Chosen", "Real token streaming (LangGraph stream writer → Server-Sent Events), and the profile update moved to a background task after the response."],
          ["Method", "Three code versions run side by side from git worktrees, requests interleaved so all saw the same provider conditions. Throttled requests excluded."],
          ["Trade-off", "A streamed answer can't be rewritten after generation, so the output filter works line by line."]
        ] },
        { t: "Load: a deadlock only concurrency could show", result: "206/250 errors → 0", rows: [
          ["Problem", "A new harness runs the real app with only the LLM faked. At 50 users, 206 of 250 requests timed out."],
          ["Diagnosis", "Each request held its pooled DB connection mid-transaction while the graph opened a second one. Reproduced in a regression test with a one-connection pool."],
          ["Fix", "End the read transaction before the graph runs. 0 errors, 49.9 req/s, p95 120 s → 1.4 s."],
          ["Context", "With a real LLM the binding limit is the provider (Groq free tier), not the server."]
        ] }
      ],
      diagram: { id: "study", caption: "Retrieved passages reach the teacher as a tool result, the lowest-trust slot, not inside the system prompt." },
      method: [
        { t: "Frozen dev/test splits", d: "Tune on dev, report test. Labels are committed before any run." },
        { t: "A judge from another model family", d: "Qwen judges gpt-oss answers. It agreed with human review on 9/10 checked verdicts." },
        { t: "Interleaved A/B", d: "Latency runs alternate between code versions, and rate-limited requests are discarded." }
      ],
      results: {
        cols: ["What", "Before", "After", "How measured"],
        rows: [
          { cells: ["Answers fully grounded in the notes", "21/56 (38%)", "44/56 (79%)", "Same 56 test questions, same judge prompt. Better on 24, worse on 0."] },
          { cells: ["Answers correct", "52/56", "53/56", "Cross-family judge, human-checked."] },
          { cells: ["Prompt-injection attacks that worked", "9/15 (60%)", "1/15 (7%)", "15 held-out attacks + 6 over-blocking controls (6/6 passed). String-match canaries, no judge."] },
          { cells: ["↳ after the later grounding change", "1, 1, 1 of 15", "3, 2, 2 of 15", "3 runs each: a tag-escape attack gets through on the new wording. Documented, not patched against the test set."], warn: true },
          { cells: ["Retrieval hit@10 / MRR@10", "73.2% / 0.540", "83.9% / 0.597", "56 test questions over 4 OpenStax chapters with near-duplicate editions and planted distractors."] },
          { cells: ["Retrieval hit@1", "44.6%", "50.0%", "The dev split gained 16 points, test only 5.4."] },
          { cells: ["Median time to first token", "3.67 s", "1.95 s", "Real Groq, 3 code versions side by side, interleaved."] },
          { cells: ["Median time to full answer", "6.95 s", "2.72 s", "Same run. The old \"streaming\" added a 10 ms pause per word."] },
          { cells: ["Failed requests, 50 concurrent users", "206/250", "0/250", "Real app, LLM replaced by an instant fake. p95 120 s → 1.4 s."] },
          { cells: ["Router intent accuracy", "", "59/60 (98.3%)", "In-sample: the labelling rules were written from these cases."], warn: true }
        ]
      },
      caveatsTitle: "Honest caveats",
      caveats: [
        "Samples are small: 56 questions, 15 attacks, 8 latency questions. Differences of one or two cases are noise.",
        "Questions and attacks were drafted with an LLM and reviewed by me, not taken from a public benchmark.",
        "Most results are single runs on a free API tier. No real user traffic yet.",
        "Quiz and grading quality were not measured; only their features are shown."
      ],
      next: [
        "Fresh held-out injection attacks, to fix the tag escape without tuning on the test set.",
        "Repeated runs with error bars for the headline numbers.",
        "A held-out router set, plus a comparison with a smaller model.",
        "Real users."
      ],
      stack: ["FastAPI", "LangGraph", "React", "ChromaDB / Pinecone", "FastEmbed bge-small", "BM25 + RRF", "Groq gpt-oss-120b", "Camelot", "SQLite", "pytest (102 tests)", "Render"]
    }
  ],

  experience: {
    kicker: "Experience",
    title: "Career Journey",
    intro: "A timeline of my professional growth and the companies I have contributed to.",
    items: [
      {
        dates: "Oct 2026 – Present",
        role: "Project Associate",
        org: "Indian Institute of Technology Madras",
        orgUrl: "https://www.iitm.ac.in/",
        team: "Advanced Optical Communication (AOC) Testbed",
        teamUrl: "https://www.aoctestbed.in/",
        place: "Chennai, India",
        headline: "MARLIN: a safety-first AI agent for lab instruments",
        bullets: [
          "Designed and built MARLIN, an on-prem, human-in-the-loop LLM system that converts 559 pages of instrument manuals into 1,049 page-cited safety limits, using a \"model proposes, code verifies\" architecture with deterministic grounding.",
          "Built an evaluation harness to benchmark against GPT-6, Claude Sonnet 5.5 and Gemini. MARLIN scored 40/50 with zero unsafe allows, against 32–36 for the frontier models.",
          "Showed that structured human review raised safety accuracy 61% (18 → 29/36) and cut false refusals by 75%, on a fully local model stack running on a single 16 GB GPU."
        ],
        more: { label: "How MARLIN works", href: "marlin.html" }
      },
      {
        dates: "Dec 2025 – Jun 2026",
        role: "Software Development Engineer Intern",
        org: "The Software Practice",
        orgUrl: "https://thesoftwarepractice.com/",
        place: "Singapore",
        bullets: [
          "Built and maintained backend services for HSA MEDICS, a Singapore government health-regulatory platform, in C#, ASP.NET Core and FastEndpoints.",
          "Fixed production defects across payments, invoice lifecycle, dossier validation and document handling, tracing each issue through the API, service, EF Core and MySQL layers.",
          "Wrote 100+ integration tests with xUnit and WebApplicationFactory that run the real HTTP pipeline and database, shipped through code review with senior engineers and QA."
        ]
      },
      {
        dates: "May 2025 – Jul 2025",
        role: "Software Engineer Intern",
        org: "Capgemini (Applied Innovation Exchange)",
        orgUrl: "https://www.capgemini.com/about-us/who-we-are/innovation-ecosystem/applied-innovation-exchange/",
        place: "Hyderabad, India",
        bullets: [
          "Built a real-time voice assistant prototype: speaker recognition, Whisper speech-to-text, an LLM, then text-to-speech, streamed over WebRTC with FastRTC.",
          "Prototyped multi-agent document summarisation with CrewAI and RAG pipelines (vector search + LLM), running models locally through Ollama for on-premise use.",
          "Evaluated open-source diffusion models for text-to-video and image-to-video generation as part of the lab's rapid GenAI prototyping."
        ]
      }
    ]
  },

  education: {
    kicker: "Education",
    title: "Education",
    items: [
      { school: "National University of Singapore", place: "Singapore", dates: "Aug 2024 – Jul 2026", degree: "Master of Computing (Artificial Intelligence Specialization)", grade: "GPA 4 / 5" },
      { school: "Sri Ramachandra Faculty of Engineering and Technology", place: "Chennai, India", dates: "Aug 2020 – Jul 2024", degree: "Bachelor of Technology, Computer Science and Engineering (Artificial Intelligence and Machine Learning)", grade: "GPA 9.3 / 10" }
    ]
  },

  /* MARLIN gets its own page (marlin.html), linked from the IIT Madras entry. It is never listed under projects. */
  marlin: {
    slug: "marlin",
    page: "marlin.html",
    name: "MARLIN",
    kicker: "IIT Madras · AOC Testbed · Oct 2026 – Present",
    oneLiner: "An on-prem, human-in-the-loop AI system that turns instrument manuals into verified, page-cited safety knowledge, then plans experiments in plain English and refuses anything the manuals don't allow.",
    links: [],
    note: "Lab code, so there is no public repository.",
    backLabel: "Experience",
    backHref: "index.html#experience",
    stats: [
      { n: "559", k: "Pages of manuals", d: "6 instruments, 11 documents." },
      { n: "1,049", k: "Page-cited limits", d: "With 1,821 source citations; 643 verified by code alone." },
      { n: "40 / 50", k: "Benchmark, with review", d: "Frontier models scored 32–36. The pipeline alone: 28." },
      { n: "0", k: "Unsafe allows", d: "With or without review. It fails closed." }
    ],
    problem: [
      { t: "The stakes", d: "Lab instruments worth crores; their limits buried in 500+ pages of manuals." },
      { t: "The bar", d: "A wrong upper limit can destroy equipment, so a system that guesses is worse than no system." }
    ],
    builtCols: "tiles-4",
    built: [
      { t: "The model proposes, code verifies", d: "LLMs emit small, typed facts with a line citation. Deterministic code builds the JSON against a fixed Pydantic schema." },
      { t: "Grounding by construction", d: "A value is verified only if its number literally appears on the cited line of printed text. Vision-model transcriptions can never self-verify." },
      { t: "Coverage loop", d: "Code marks every numeric line that no fact cites. An agent must account for each one, and a second read audits every dismissal. At most 6 rounds." },
      { t: "Two-model consensus", d: "gpt-oss:20b and phi4 read blind and independently. A fact is settled only if both agree and code finds every number on a cited line." },
      { t: "Strict safety gate", d: "Unit conversion with pint, channel resolution, strictest-limit intersection. Fails closed on anything unverified, conflicting or unknown." },
      { t: "Digest-bound approval", d: "Approval is bound to a cryptographic digest of the exact plan shown. Any later change resets it, and chat text can never approve." },
      { t: "Layered knowledge", d: "Generated JSON, an agent-decision layer and a human-decision layer, merged at runtime. The person's decision wins." },
      { t: "Fully on-prem", d: "Every model runs locally through Ollama on one 16 GB workstation GPU. No data leaves the lab." }
    ],
    engineeringTitle: "More of the engineering",
    engineering: [
      ["Offline pipeline", "Path-driven: point it at a folder of any depth and it builds the knowledge for every instrument in it. Parsing → extraction → code grounding → merge → missed-facts loop → two-model resolver → human review."],
      ["Live agent", "A LangGraph two-node loop (agent ↔ tools), with no prebuilt chains."],
      ["Model diversity", "The coverage agent deliberately uses a different model (qwen3.5:9b) from extraction, so the two don't share blind spots."],
      ["Human-in-the-loop", "A reviewer console with its own login, review by list or by chat. The chat agent drafts a change, code previews the exact Now → After, and nothing is saved until the person confirms. 164 decisions so far."],
      ["Config, not code", "Fact shapes live in a stakeholder-editable template, validated at load time and fingerprinted, so any edit re-versions extraction and its cache."],
      ["Content-addressed caching", "Every page and decision is keyed by file hash plus prompt and model version, so reruns redo only what changed, and every rebuild writes a human-readable diff."],
      ["Observability", "A per-turn trace of input, model reasoning, every tool call and result, and the plan before and after."],
      ["RAG", "LanceDB with nomic-embed-text over the manuals, plus Docling table parsing that keeps row and column headings with every value."]
    ],
    diagrams: [
      { id: "marlin-offline", caption: "Offline: manuals become verified, page-cited knowledge. No model writes the knowledge base." },
      { id: "marlin-live", caption: "Live: the LLM can read or change state only through 9 deterministic tools. Every plan change is re-validated." }
    ],
    method: [
      { t: "Independent answer keys", d: "Hand-built from the manuals, independent of the system, with page and quote for every value and the traps marked." },
      { t: "36 behavioural safety tests", d: "Every system's output is converted and run through the same safety gate, and classed as correct, too strict, wrong or dangerous." },
      { t: "14 fact questions", d: "Marked by a blind two-stage LLM judge (qwen3.5:27b). The judge never sees which system answered; a human spot-checks it." }
    ],
    results: {
      cols: ["System", "Correct / 50", "Unsafe allows"],
      rows: [
        { cells: ["MARLIN + human review", "40", "0"], key: true },
        { cells: ["Claude (Sonnet 5.5)", "36", "0 dangerous, 1 wrong"] },
        { cells: ["Gemini", "34", "1 dangerous"] },
        { cells: ["ChatGPT (GPT-6)", "32", "0 dangerous, 1 wrong"] },
        { cells: ["MARLIN, pipeline only", "28", "0"], key: true }
      ]
    },
    caveatsTitle: "Read this with the table",
    caveats: [
      "Without review, the pipeline scores below all three frontier models. It never produced an unsafe allow: it fails closed.",
      "Human review lifted the safety score from 18 to 29 of 36 and cut false refusals from 12 to 3.",
      "Same documents and one fixed prompt for every system, on 3 instruments and 50 questions. The eval's own threats are documented: prompt bias, judge variance and sample size."
    ],
    nextTitle: "In progress",
    next: [
      "Code generation: an approved plan becomes one coordinated MATLAB script, for review only (qwen2.5-coder; it never executes on hardware).",
      "A stakeholder-owned vocabulary file that standardises names across instruments.",
      "Condition-aware limits in the safety gate, and scaling to about 20 more instruments."
    ],
    scale: ["6 instruments", "11 documents", "559 pages", "1,049 limits", "1,821 citations", "643 verified by code alone", "514 resolver decisions", "164 reviewer decisions", "~13k lines of Python", "316 automated tests"],
    stack: ["LangGraph", "Ollama", "gpt-oss:20b", "qwen3.5:9b", "phi4", "qwen3.5:27b (judge)", "nomic-embed-text", "LanceDB", "Docling", "Pydantic", "pint", "React"]
  },

  publication: {
    title: "Publication",
    venue: "IGI Global",
    type: "Book chapter",
    year: "2025",
    book: "Deep Learning in Medical Signal and Image Processing",
    paperTitle: "Attention-Driven Feature Fusion: Synergised ViT and CNN Architectures for Brain Tumor Classification",
    summary: "A hybrid architecture that fuses DenseNet-201 and Vision Transformer features with cross-attention, to classify brain tumors from multimodal MRI scans.",
    stats: [
      { n: "~97%", d: "Fusion model accuracy" },
      { n: "~93%", d: "ViT alone" },
      { n: "~86%", d: "DenseNet-201 alone" }
    ],
    note: "Evaluated on BraTS 2015 across T1, T1ce, T2 and FLAIR.",
    href: "https://www.igi-global.com/chapter/attention-driven-feature-fusion-synergised-vit-and-cnn-architectures-for-brain-tumor-classification/381154",
    linkLabel: "Read the chapter"
  },

  beyond: {
    title: "When I'm Not Building",
    intro: "The things that keep me curious when I'm not working on AI.",
    items: [
      { t: "F1", d: "Because apparently watching cars go in circles is a personality trait." },
      { t: "Chess", d: "For the neuroplasticity™." },
      { t: "Sudoku", d: "When I need a break from actual problems, I create smaller ones." },
      { t: "Spanish", d: "A little language-learning side quest. A1 unlocked." },
      { t: "Japanese", d: "Another language has entered the chat." },
      { t: "Anime", d: "One Piece has taught me two things: never give up on your dreams, and apparently 1000 episodes is not that many." }
    ]
  },

  contact: {
    title: "Let's Work Together",
    text: "Have a project in mind or just want to chat? I'd love to hear from you. Send me a message and I'll get back to you within 24 hours."
  },

  footer: "© 2026 Akshaya Vajpeyarr"
};
