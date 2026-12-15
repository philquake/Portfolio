import type { Project, ProjectCategory } from "@/types";

export const categories: ProjectCategory[] = [
  "Web Applications",
  "Mobile Applications",
  "Backend and APIs",
  "Database Projects",
  "Business Websites",
];

const img = (slug: string, file: string, alt: string) => ({ src: `/images/projects/${slug}/${file}`, alt });

/**
 * Add a project by adding an object here. Screenshots go in
 * public/images/projects/<slug>/. A project with no screenshots shows a
 * placeholder panel. Leave liveUrl / sourceUrl out when there is none.
 */
export const projects: Project[] = [
  {
    slug: "penny",
    name: "Penny",
    tagline: "Personal finance application",
    description:
      "An end-to-end encrypted personal finance app for iOS and Android. It tracks transactions, budgets, savings goals and debts, and the server only ever stores ciphertext.",
    categories: ["Mobile Applications", "Backend and APIs"],
    stack: ["Flutter", "Dart", "Riverpod", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic"],
    status: "Not yet released (in App Store review; Google Play production access granted)",
    device: "phone",
    screenshots: [
      img("penny", "01_overview.png", "Penny overview screen with total balance, budgets and recent transactions"),
      img("penny", "02_budgets.png", "Penny budgets screen"),
      img("penny", "03_wallet.png", "Penny wallet screen with cash, savings and debt"),
      img("penny", "04_debts.png", "Penny debt tracking screen"),
      img("penny", "05_payoff_planner.png", "Penny debt payoff planner"),
      img("penny", "06_reports.png", "Penny monthly report screen"),
      img("penny", "07_reports_advanced.png", "Penny advanced reports screen"),
      img("penny", "08_savings_vs_debt.png", "Penny savings versus debt comparison"),
    ],
    featured: true,
    caseStudy: {
      overview:
        "Penny is a personal finance app that pairs a Flutter client for iOS and Android with a FastAPI backend on PostgreSQL. It started as a self-hosted app for a small trusted group and is being prepared for public release as a freemium subscription, Penny Plus.",
      problem:
        "Budgeting apps hold some of the most sensitive data a person has, and most of them can read all of it on their servers. Penny set out to give people full financial tracking without asking them to trust the server with their numbers.",
      objectives: [
        "Track income, expenses, transfers, savings and debts in one mobile app",
        "Encrypt every record on the device, so the server stores only ciphertext",
        "Keep working offline and sync when the connection returns",
        "Support several devices per account without the server ever holding a readable key",
      ],
      solution:
        "Each account has one random data key. Every record is encrypted with AES-256-GCM on the phone before upload, and the server only holds that key sealed to a device's public key or to a recovery key. Because the server cannot read the data, all finance maths (balances, budget windows, daily interest, reports, payoff plans) runs on the device.",
      architecture: [
        "Flutter screens receive callbacks and never call the API directly",
        "Riverpod providers and controllers hold session, vault and data state",
        "Repositories sit on a vault layer that applies data rules and ledger maths over decrypted records held in memory, with an encrypted on-device cache and a sync queue",
        "FastAPI routers call a single CRUD layer, the only code that touches SQL, through SQLAlchemy to PostgreSQL",
        "Alembic migrations, with a migrate script that takes a verified backup before upgrading on self-hosted servers",
        "The public API runs on Fly.io with Neon Postgres, with email through Resend",
        "GitHub Actions runs the backend and Flutter tests, and a merge deploys the API only when both pass",
      ],
      features: [
        "Sign-up with email verification and password reset, Google sign-in, and Sign in with Apple on iOS",
        "A first-run questionnaire that sets up a real first expense and a debt, savings goal or budget, with no sample data",
        "New devices approved by scanning a QR code on a trusted device, plus a recovery key; up to five devices per account, each revocable",
        "Works offline from an encrypted on-device cache and syncs when back online",
        "Transactions, accounts, transfers, recurring transactions and custom categories",
        "Budget plans with weekly, monthly or yearly periods, and an offer to carry leftover money forward",
        "Savings goals, and credit card and loan tracking with daily interest and a debt-free date",
        "Payoff planner comparing the avalanche and snowball methods, with interest saved (Plus)",
        "On-device receipt scanning that fills in a draft transaction",
        "Statement import from CSV, TSV, OFX/QFX, XLSX and PDF, parsed on the device with duplicate checks (scanned PDFs on Android)",
        "CSV and Excel workbook export (Plus)",
        "Reports by category and time range, with net worth trend and cash-flow forecast on Plus",
        "Local notifications computed on the phone: budget thresholds and expense reminders",
        "Home-screen widgets on Android and iPhone for quick add and cash on hand",
        "Light and dark themes, motion that respects reduce-motion, and switchable haptics",
        "Account deletion from Settings",
        "Subscriptions through RevenueCat, confirmed by the server before Plus is granted",
        "Admin dashboard with health, crash groups, feedback and an audit log, and no access to financial data",
      ],
      challenges: [
        {
          challenge: "The server cannot compute anything, because it cannot read the data.",
          solution:
            "All finance maths moved to the client in a single ledger module. A test suite pins its results to figures computed by the original server code, so the move could not quietly change anyone's balances.",
        },
        {
          challenge: "Two devices can edit the same record while offline.",
          solution:
            "The server stores ciphertext records with version numbers and conflicts are settled on the phone: the later edit wins and a delete always wins.",
        },
        {
          challenge: "A password reset must not become a way into someone's data.",
          solution:
            "The data key is never derived from the password. It is sealed to device keys (X25519) and to a recovery key, so resetting a password gives access to the account but not to the records.",
        },
        {
          challenge: "A subscription's limits are hard to enforce on data the server cannot read.",
          solution:
            "Most Plus limits are enforced in the app, and the server enforces the one it can see, which devices may back up. If Plus lapses, every record is kept and stays readable.",
        },
        {
          challenge: "Restoring the database from a backup can leave devices quietly out of step.",
          solution:
            "A restore is followed by a script that tells every device to sync from scratch and push back the encrypted records the backup was missing.",
        },
        {
          challenge: "Encryption does not hide everything.",
          solution:
            "Records are padded to blur their size, and the limits are documented: the server still sees account details such as email and IP address, and the encryption protects against reading, not tampering.",
        },
      ],
      lessons: [
        "Encryption is an architecture decision, not a feature: it decides where every calculation is allowed to run.",
        "Keeping one layer as the only code that touches SQL makes a backend much easier to test and reason about.",
        "Migrations on real data need a backup step and a rehearsal on a copy first.",
      ],
    },
  },
  {
    slug: "cxc-platform",
    name: "CXC Platform",
    tagline: "Educational learning platform",
    description:
      "A free exam-prep site for Caribbean students taking CSEC Information Technology and CAPE Computer Science, with lessons, quizzes, timed mock exams, flashcards and progress tracking.",
    categories: ["Web Applications", "Database Projects"],
    stack: ["Python", "Django", "PostgreSQL", "JavaScript", "CSS", "Cloudinary"],
    status: "In development",
    device: "desktop",
    screenshots: [
      img("cxc-platform", "01-home.png", "CXC Platform home page with a sample exam question"),
      img("cxc-platform", "02-course.png", "CXC Platform course page with units and lessons"),
      img("cxc-platform", "03-lesson.png", "CXC Platform lesson reader"),
      img("cxc-platform", "04-tools.png", "CXC Platform binary converter tool"),
      img("cxc-platform", "05-quizzes.png", "CXC Platform practice quizzes page"),
      img("cxc-platform", "06-sql-practice.png", "CXC Platform SQL practice sandbox"),
      img("cxc-platform", "07-spreadsheet.png", "CXC Platform spreadsheet formula practice"),
      img("cxc-platform", "08-dashboard.png", "CXC Platform progress dashboard with level, XP, streak and badges"),
      img("cxc-platform", "09-quiz.png", "CXC Platform multiple choice quiz question"),
      img("cxc-platform", "10-flashcards.png", "CXC Platform flashcard review of due cards"),
      img("cxc-platform", "11-study-plan.png", "CXC Platform study plan counting down to an exam date"),
    ],
    sourceUrl: "https://github.com/philquake/cxc_platform",
    featured: true,
    caseStudy: {
      overview:
        "CXC Platform (branded compile/) is a Django web application where students read lessons, take practice quizzes and timed mock exams, review flashcards, and track their progress with XP, streaks, leaderboards and study plans.",
      problem:
        "Students preparing for CSEC Information Technology and CAPE Computer Science often study on their own, with little practice material that explains why an answer is right or adapts to what they keep getting wrong.",
      objectives: [
        "Give self-studying students lessons and practice in one free site",
        "Turn mistakes into review material automatically",
        "Show each student where they stand and what to study next",
        "Let one person author and manage all of the content",
      ],
      solution:
        "The platform is organised as Django apps for accounts, subjects, lessons, questions, quizzes and progress. Missed questions become flashcards scheduled with SM-2 spaced repetition, and each student is moved between guided, personalised and exam-practice quiz pathways per topic, based on recent results.",
      architecture: [
        "Django project split into focused apps: accounts, core, lessons, progress, questions, quizzes and subjects",
        "PostgreSQL in production, with in-memory SQLite for the test suite",
        "Server-rendered templates with plain CSS and JavaScript, no build step",
        "Lesson authoring in the Django admin with a rich-text editor and Cloudinary image uploads",
        "Login throttling and HTML sanitising on user-supplied content",
      ],
      features: [
        "User accounts with email verification, profile, data download and account deletion",
        "Courses grouped into units, with a lesson reader and mastery meters",
        "Quizzes in five formats: multiple choice, true/false, short answer, matching and worded answers",
        "Timed mock exams weighted by topic, with a timer that survives a page reload",
        "Flashcards and a mistake bank built from missed questions",
        "XP, levels, daily streaks with a weekly streak freeze, badges and leaderboards",
        "Study plans built from an exam date, with a days-left countdown on the dashboard",
        "SQL and spreadsheet practice tools and a binary converter",
        "Students can report a mistake in a question, which goes to an admin review queue",
        "Question bank with CSV import and export, a quiz generator and a marking queue",
        "Optional AI marking of worded answers with a local Ollama model, which the admin can overwrite",
      ],
      challenges: [
        {
          challenge: "Worded exam answers are hard to mark automatically.",
          solution:
            "They go to a marking queue. A command I run on my own computer can mark them with a local Ollama model: the feedback is labelled \"Marked by AI\", I can overwrite any mark, and the student sees the result once it is marked.",
        },
        {
          challenge: "Students at different levels need different practice on the same topic.",
          solution:
            "Quiz pathways are assigned per topic from recent results, so the difficulty adjusts without the student having to choose a level.",
        },
      ],
      lessons: [
        "Splitting a Django project into small apps early keeps each part understandable as features pile up.",
        "Progress tracking touches almost every model, so it pays to design the data model before the screens.",
        "Admin tooling for content is as much a part of the product as the student-facing pages.",
      ],
    },
  },
  {
    slug: "pokedatabase",
    name: "Pokédatabase",
    tagline: "Database and information application",
    description:
      "A Django reference app that catalogues Pokémon data from PokéAPI in a local database, with a filterable Pokédex, detail pages for stats, moves, evolutions and encounters, and a team builder and comparison tool.",
    categories: ["Database Projects", "Web Applications"],
    stack: ["Python", "Django", "SQLite", "Bootstrap", "JavaScript", "PokéAPI"],
    status: "In active development",
    device: "desktop",
    screenshots: [
      img("pokedatabase", "01-home.png", "Pokédatabase home page with a featured Pokémon and search"),
      img("pokedatabase", "02-pokedex.png", "Pokédatabase Pokédex listing with type badges"),
      img("pokedatabase", "03-detail.png", "Pokédatabase detail page for Bulbasaur with base stats chart and evolution chain"),
      img("pokedatabase", "04-types.png", "Pokédatabase types page"),
      img("pokedatabase", "05-moves.png", "Pokédatabase moves table with filters"),
      img("pokedatabase", "06-rankings.png", "Pokédatabase competitive rankings by base stats"),
      img("pokedatabase", "07-evolution.png", "Pokédatabase evolution chain for Bulbasaur with the level needed for each step"),
    ],
    sourceUrl: "https://github.com/philquake/PokeDatabase",
    featured: true,
    caseStudy: {
      overview:
        "Pokédatabase is a Django application that stores Pokémon, moves and encounters in SQLite and presents them through a searchable Pokédex and detailed information pages.",
      problem:
        "PokéAPI is a rich public data source, but its data is spread across many endpoints. The opportunity was to pull it into a local relational database and present it as one fast, browsable reference.",
      objectives: [
        "Model Pokémon, moves and encounters as relational data",
        "Import and refresh data from an external API reliably",
        "Provide search, a full listing and a detail page per Pokémon",
        "Back the application with automated tests",
      ],
      solution:
        "Data is fetched from PokéAPI and stored in three models: one row per species, one per move, game version and learn method, and one per wild encounter. A management command syncs new entries and re-checks stored ones, and a staff-only page triggers smaller refreshes from the browser.",
      architecture: [
        "Django models for Pokémon, moves and encounters, registered in the Django admin",
        "A services layer that wraps the external API client and data handling",
        "Management commands for importing a seed file and syncing from the API",
        "Server-rendered templates with Bootstrap and custom template tags",
        "Unit tests for data, templates, URLs and views, plus Selenium functional tests",
      ],
      features: [
        "Pokédex listing with search by name and region and type filters",
        "Detail pages with types, base stats, type defenses, evolution chain with the level, item, trade or other requirement for each step, moves, encounters and alternate forms (regional variants, Megas, Gigantamax)",
        "Browse pages for types, regions, abilities, moves, items and competitive rankings with speed tiers",
        "Shareable comparison of two to four Pokémon: stats, weaknesses and shared moves",
        "Anonymous, shareable team builder with defensive weaknesses, move-type coverage and coverage suggestions",
        "Home page with featured Pokémon",
        "Staff sync page and a command-line sync for larger updates",
      ],
      challenges: [
        {
          challenge: "A full refresh from the API takes too long for a single web request.",
          solution:
            "Large syncs run as a management command, and each Pokémon is saved as soon as it is fetched, so an interrupted sync keeps its progress.",
        },
        {
          challenge: "Re-importing data must not create duplicates.",
          solution: "Imports update existing rows in place, so the seed command is safe to run again.",
        },
      ],
      lessons: [
        "Storing external API data locally makes pages fast and keeps the app working when the API is slow.",
        "Writing tests alongside features made it safe to restructure the data layer.",
        "Long-running work belongs in a command or background job, not in a request.",
      ],
    },
  },
  {
    slug: "fitpass",
    name: "FitPass",
    tagline: "Fitness tracking application",
    description:
      "A fitness tracker for iOS and Android with training programmes, guided workouts, your own routines, progress charts and accounts that sync your workout log.",
    categories: ["Mobile Applications", "Backend and APIs"],
    stack: ["Flutter", "Dart", "FastAPI", "SQLAlchemy", "PostgreSQL", "SQLite"],
    status: "Not yet released",
    device: "phone",
    screenshots: [
      img("fitpass", "01-workouts.png", "FitPass workouts screen with categories and suggested programmes"),
      img("fitpass", "02-plan.png", "FitPass weekly plan with completed and missed workouts"),
      img("fitpass", "03-exercises.png", "FitPass searchable exercise library"),
      img("fitpass", "04-profile.png", "FitPass profile with body weight and training volume chart"),
      img("fitpass", "05-settings.png", "FitPass settings for appearance, workout mode, rest timer and units"),
    ],
    featured: false,
    caseStudy: {
      overview:
        "FitPass pairs a Flutter app with a FastAPI backend. Logging and a set of free plans cost nothing, and the full programme library and adaptive plans are a subscription.",
      problem:
        "Logging a workout should be quick in the gym, and a training plan should respond to what you actually lifted, including the sessions you missed.",
      objectives: [
        "Make logging a set fast, with last time's numbers already filled in",
        "Offer ready-made programmes and let people build their own routines",
        "Show progress over time",
        "Back up the workout log to an account",
      ],
      solution:
        "Workouts run guided, one set at a time with a rest timer, or as a quick log. Next-weight targets, deloads and exercise swaps are worked out on the phone from the workout log, and the server checks purchases before unlocking premium features.",
      architecture: [
        "Flutter client for iOS and Android with Riverpod and ChangeNotifier services",
        "FastAPI backend with SQLAlchemy, using SQLite locally and PostgreSQL in production",
        "Google or email sign-in, with password reset by emailed code",
        "Premium purchases confirmed with Google Play on the server",
        "GitHub Actions runs analysis and tests",
      ],
      features: [
        "Programme library and a bundled exercise database with detail pages",
        "Guided and quick-log workout modes",
        "Routines that repeat weekly, planned workouts and local reminders",
        "Adaptive plans: next-weight targets, deloads, moving missed workouts and exercise swaps",
        "Week streak, personal records, strength and volume charts and body weight",
        "Workout log sync, account deletion and CSV export",
      ],
      challenges: [
        {
          challenge: "A plan that adapts should not need a smart server.",
          solution:
            "Targets, deloads and swaps are calculated on the phone from the workout log, so almost nothing new has to be stored.",
        },
        {
          challenge: "A subscription cannot be trusted to the app alone.",
          solution: "The server asks Google Play about each purchase before treating an account as premium.",
        },
      ],
      lessons: [
        "Offering a quick mode beside a guided one serves people who train differently without splitting the data.",
        "Deriving advice from the log keeps the data model small.",
      ],
    },
  },
  {
    slug: "run-coach",
    name: "Run Coach",
    tagline: "Local race training coach",
    description:
      "A private half-marathon training coach that runs on your own computer, with an adaptive plan, nutrition and sleep targets, race readiness and an optional local AI coach.",
    categories: ["Web Applications", "Database Projects"],
    stack: ["Python", "Flask", "SQLite", "JavaScript", "Ollama"],
    status: "Working personal tool, open source",
    device: "desktop",
    screenshots: [
      img("run-coach", "01-dashboard.png", "Run Coach dashboard with race countdown, mileage and readiness, using demo data"),
      img("run-coach", "02-plan.png", "Run Coach weekly training plan with distances and paces"),
      img("run-coach", "03-nutrition.png", "Run Coach daily nutrition targets and meal timing"),
      img("run-coach", "04-race.png", "Run Coach race readiness score with the evidence behind it"),
    ],
    sourceUrl: "https://github.com/philquake/RunBwoy",
    featured: false,
    caseStudy: {
      overview:
        "Run Coach is a single-user Flask application over SQLite: no login, no cloud and no tracking. Runs, weight, sleep and food logs stay in one folder on the computer. Screenshots use made-up demo data.",
      problem:
        "Most training apps want an account, a subscription and your data, and can promise more than is safe or realistic.",
      objectives: [
        "Rebuild the training plan from what has actually been run",
        "Keep all personal data on the user's own computer",
        "Say how confident each estimate is and what it is based on",
        "Add an AI coach that cannot invent numbers or change the plan",
      ],
      solution:
        "Every calculation is a plain Python function with no database or network. Plan changes are proposed and only saved when confirmed, and the optional AI coach runs locally through Ollama.",
      architecture: [
        "A small Flask API over SQLite",
        "A calculation engine of plain functions, tested on its own",
        "Plain HTML, CSS and JavaScript with no build step",
        "A local Ollama model that answers from the user's figures and a library of notes",
      ],
      features: [
        "Adaptive four-day running plan with pace, duration and effort for every run",
        "Projected half-marathon time and training paces",
        "Daily nutrition, water and sleep targets",
        "Race readiness score with confidence and missing evidence",
        "Import of GPX files and Strava screenshots",
        "Google Calendar export or sync",
      ],
      challenges: [
        {
          challenge: "Small local models make mistakes.",
          solution:
            "Numbers come from code and are handed to the model to quote, and it can only propose plan changes for the user to confirm.",
        },
        {
          challenge: "Advice about pain or illness must not depend on a model's wording.",
          solution: "Warning symptoms get fixed messages that tell the user to get medical help.",
        },
      ],
      lessons: [
        "Keeping calculations separate from storage and the model makes them easy to test.",
        "Being honest about estimates is a design feature.",
      ],
    },
  },
  {
    slug: "garden",
    name: "Garden",
    tagline: "Habit tracker that grows plants",
    description:
      "A habit tracker where every habit grows its own plant. Streaks forgive a couple of slips a month, plants never die, and the data stays on the phone.",
    categories: ["Mobile Applications"],
    stack: ["Flutter", "Dart", "Riverpod", "SQLite"],
    status: "Paused, device testing still to do",
    device: "phone",
    screenshots: [
      img("garden", "01-home.png", "Garden home screen with today's progress and a plant for each habit"),
      img("garden", "02-habit.png", "Garden habit detail with score and history charts"),
      img("garden", "03-new-habit.png", "Garden new habit screen with a choice of plants"),
    ],
    sourceUrl: "https://github.com/philquake/Garden",
    featured: false,
    caseStudy: {
      overview:
        "Garden is a Flutter app with no accounts: logging a habit grows its plant stage by stage until the habit is formed. Screenshots use sample habits.",
      problem: "Many habit trackers reset everything after one missed day, which makes it easy to give up.",
      objectives: [
        "Make progress visible and encouraging",
        "Forgive an occasional missed day",
        "Work without an account or a server",
      ],
      solution:
        "Daily and weekday habits get two free misses a month, applied automatically, and a habit counts as formed after 66 done or forgiven days.",
      architecture: [
        "Pure rules for schedules, streaks and scoring with no Flutter dependency",
        "SQLite store for habits and completions",
        "Riverpod providers and a garden controller",
        "Charts drawn in code, with unit and widget tests",
      ],
      features: [
        "Yes or no habits and number habits",
        "Daily, times-a-week or fixed-weekday schedules",
        "Thirty plants with five growth stages each",
        "Score and history charts, and an editable calendar",
        "Optional reminders, light and dark themes",
        "CSV export and a restorable backup file",
      ],
      challenges: [
        {
          challenge: "Streak rules get complicated quickly.",
          solution: "All of them live in one layer of pure Dart that can be tested without a device.",
        },
      ],
      lessons: ["Separating rules from screens made it safe to redesign the interface."],
    },
  },
  {
    slug: "tower-tide",
    name: "Tower Tide",
    tagline: "Mobile stacking game",
    description:
      "A one-tap stacking game for Android: drop sliding blocks to build a tower while the tide rises, and make perfect drops to push the water back down.",
    categories: ["Mobile Applications"],
    stack: ["Unity", "C#", "Google AdMob"],
    status: "Not yet released, tested on an Android emulator",
    device: "phone",
    screenshots: [
      img("tower-tide", "01-title.png", "Tower Tide title screen"),
      img("tower-tide", "02-streak.png", "Tower Tide run with a streak of perfect drops"),
      img("tower-tide", "03-high.png", "Tower Tide tall tower under a starry sky"),
      img("tower-tide", "04-danger.png", "Tower Tide warning as the water nears the top block"),
      img("tower-tide", "05-drowned.png", "Tower Tide game over screen"),
    ],
    featured: false,
    caseStudy: {
      overview:
        "Tower Tide is a Unity game built entirely in code: the screens, sprites, particles and sounds are generated at runtime, with no art or audio files.",
      problem: "A tap-to-stack game needs a reason to hurry. A rising tide adds one.",
      objectives: [
        "A game that can be learned in one tap",
        "Build all visuals and sound from code",
        "Cover the full game loop with automated tests",
      ],
      solution:
        "Overhang is cut off each drop, perfect drops lower the water, and the run ends when the tide covers the top block.",
      architecture: [
        "Unity project in C# that builds its scene at runtime",
        "Separate files for the game loop, interface, effects, themes and ads",
        "EditMode tests for the rules and a PlayMode test that plays the whole loop",
        "Menu commands that build the Android packages",
      ],
      features: [
        "Five unlockable looks",
        "Sky that changes as the tower climbs",
        "Pause, revive, settings and vibration",
        "Rewarded and interstitial ads with limits on how often they appear, and a consent form",
      ],
      challenges: [
        {
          challenge: "Ads can easily ruin a short game.",
          solution:
            "Interstitials appear only between runs, at most every third run and never in the first two.",
        },
      ],
      lessons: ["An automated play-through that saves screenshots is a cheap way to check every screen."],
    },
  },
  {
    slug: "tv-home",
    name: "TV Home",
    tagline: "Launcher for LG smart TVs",
    description:
      "An Apple TV style launcher for LG webOS televisions, written as a single HTML page with no build step and controlled with the TV remote.",
    categories: ["Web Applications"],
    stack: ["HTML", "CSS", "JavaScript", "webOS", "TMDB API"],
    status: "Completed",
    device: "desktop",
    screenshots: [img("tv-home", "01-home.png", "TV Home launcher with app tiles and a row of sample posters")],
    sourceUrl: "https://github.com/philquake/tv-home",
    featured: false,
    caseStudy: {
      overview:
        "TV Home is a launcher app for LG webOS TVs with a rotating banner, app tiles and poster rows. The screenshot shows its sample artwork.",
      problem: "The goal was a calmer, poster-led home screen on an LG television, using the ordinary remote.",
      objectives: [
        "Show popular titles for each streaming service by country",
        "Work fully with remote arrows, OK and Back",
        "Stay a single page with no build step",
      ],
      solution:
        "One HTML page draws the banner, tiles and rows from TMDB data, and saves the tile order on the TV. Without an API key it uses placeholder titles.",
      architecture: [
        "A single HTML page with its own styles and script",
        "TMDB API for posters and availability, with data from JustWatch",
        "Packaged and installed through LG's Developer Mode tools",
      ],
      features: [
        "Rotating banner and poster rows",
        "Ten app tiles with a reorder mode",
        "Search and a trending row",
        "Magic Remote pointer support",
      ],
      challenges: [
        {
          challenge: "A TV that is not rooted limits what a launcher can do.",
          solution:
            "It runs as an ordinary app: it cannot replace the Home button, and a poster opens the service's app instead of that title. Both limits are documented.",
        },
      ],
      lessons: ["Designing for a remote makes focus and spacing the main part of the interface."],
    },
  },
  {
    slug: "calder-vaughn-reid",
    name: "Business Website Demonstration 1",
    tagline: "Law firm website",
    description:
      "A multi-page demonstration website for a fictional Jamaican law firm: practice areas, a filterable attorney directory, profiles, articles and a consultation request form.",
    categories: ["Business Websites"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Demonstration (fictional business)",
    device: "desktop",
    screenshots: [
      img("calder-vaughn-reid", "01-home.png", "Calder Vaughn & Reid demonstration law firm home page"),
      img("calder-vaughn-reid", "02-attorneys.png", "Calder Vaughn & Reid attorney directory with position filters"),
      img("calder-vaughn-reid", "03-practice-area.png", "Calder Vaughn & Reid practice area page for property and conveyancing"),
    ],
    liveUrl: "/demos/calder-vaughn-reid",
    featured: true,
    caseStudy: {
      overview:
        "A multi-page website built to show what a professional services firm can look like online. The firm, its people and its articles are fictional.",
      problem:
        "Someone choosing a lawyer wants to know whether the firm handles their kind of matter and who they would be dealing with, before they get in touch.",
      objectives: [
        "Let a visitor reach the right practice area or attorney in one or two steps",
        "Link attorneys and practice areas to each other",
        "Keep a consultation request within reach on every page",
      ],
      solution:
        "A restrained navy and serif design with practice area pages, an attorney directory filtered by position, individual profiles, short articles and a consultation form. Monograms stand in for portraits, so no real face carries a made-up name.",
      architecture: [
        "Statically generated Next.js App Router pages, with attorneys, practice areas and articles in a typed data file",
        "Tailwind CSS for layout and responsive behaviour",
        "The attorney filter uses CSS only, and the mobile menu opens with native HTML",
        "Two small client components: the menu marks the current page, and the demonstration form sends and stores nothing",
        "Photos from Unsplash served through next/image",
      ],
      features: ["Practice area pages", "Filterable attorney directory", "Attorney profiles", "Articles", "Consultation request form (demonstration)"],
      challenges: [
        {
          challenge: "Looking like a real firm without misleading anyone.",
          solution:
            "Every page carries a demonstration banner, there are no testimonials or case results, contact details are reserved examples and the demo pages are kept out of search engines.",
        },
      ],
      lessons: ["For a professional firm, how pages link people to services matters more than decoration."],
    },
  },
  {
    slug: "bluestone-build",
    name: "Business Website Demonstration 2",
    tagline: "Construction company website",
    description:
      "A multi-page demonstration website for a fictional Jamaican builder: services, a filterable project gallery, common questions and a quote request form.",
    categories: ["Business Websites"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Demonstration (fictional business)",
    device: "desktop",
    screenshots: [
      img("bluestone-build", "01-home.png", "Bluestone Build & Maintain demonstration construction company home page"),
      img("bluestone-build", "02-projects.png", "Bluestone Build sample project gallery with type filters"),
      img("bluestone-build", "03-quote.png", "Bluestone Build quote request form"),
    ],
    liveUrl: "/demos/bluestone-build",
    featured: true,
    caseStudy: {
      overview:
        "A multi-page website built to show how a construction business can turn visitors into quote requests. The company and its projects are fictional and shown with stock photos.",
      problem:
        "People planning building work compare a few firms quickly. Some live overseas and need to know how they would follow the job.",
      objectives: [
        "State the services plainly, each with its own page",
        "Show the kind of work through a project gallery",
        "Keep a quote request one tap away on every page",
      ],
      solution:
        "A bold slate grey and safety orange design with large photography, numbered services, a project gallery filtered by type, a process outline, common questions and a quote form.",
      architecture: [
        "Statically generated Next.js App Router pages, with services, projects and FAQs in a typed data file",
        "Tailwind CSS for layout and responsive behaviour",
        "The project filter uses CSS only, and the FAQ and mobile menu open with native HTML",
        "Two small client components: the menu marks the current page, and the demonstration form sends and stores nothing",
        "Photos from Unsplash served through next/image",
      ],
      features: ["Service pages", "Filterable project gallery", "FAQ", "Quote request form (demonstration)"],
      challenges: [
        {
          challenge: "Building trust without inventing reviews or statistics.",
          solution: "The site relies on clear scope, a plain process and easy contact, and labels every project as a sample.",
        },
      ],
      lessons: ["A service site works when the next step is obvious from anywhere on the page."],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
