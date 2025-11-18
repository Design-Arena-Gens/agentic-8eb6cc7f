const featured = {
  title: "서울의 밤",
  subtitle: "Feel the rhythm of Seoul while mastering essential nightlife expressions.",
  description:
    "Watch immersive K-drama scenes with interactive subtitles, instant cultural notes, and bilingual study mode tailored for global learners.",
  tags: ["K-Drama", "Intermediate", "Culture Notes", "Interactive Subs"],
  background:
    "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=1920&q=80",
};

const spotlightLessons = [
  {
    id: 1,
    title: "Market Day Survival Kit",
    difficulty: "Beginner",
    duration: "12 min",
    image:
      "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Kimchi Lab",
    difficulty: "Intermediate",
    duration: "18 min",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Idol Talk Studio",
    difficulty: "Advanced",
    duration: "25 min",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Cafe Chit-Chat",
    difficulty: "Beginner",
    duration: "9 min",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
];

const trendingShows = [
  {
    id: 1,
    title: "서울의 밤",
    genre: "Drama · Romance",
    learners: "28K learners · 92% mastery",
  },
  {
    id: 2,
    title: "한강 미스터리",
    genre: "Thriller · Mystery",
    learners: "18K learners · 88% mastery",
  },
  {
    id: 3,
    title: "K-POP 스타 메이커",
    genre: "Reality · Music",
    learners: "31K learners · 95% mastery",
  },
  {
    id: 4,
    title: "맛있는 사투리",
    genre: "Variety · Food",
    learners: "21K learners · 90% mastery",
  },
];

const learningTools = [
  {
    title: "Dual Subtitle Control",
    description:
      "Slide between English, Korean, or blended subtitles to focus on the phrases you want to master.",
    icon: "🈶",
  },
  {
    title: "Shadow Mode",
    description:
      "Record yourself repeating lines and instantly compare pronunciation with native speakers.",
    icon: "🎤",
  },
  {
    title: "Culture Cards",
    description:
      "See quick cultural context pop-ups so you never miss the meaning behind the moment.",
    icon: "🧭",
  },
  {
    title: "Live Hangouts",
    description:
      "Join weekly watch parties with certified tutors for real-time conversation practice.",
    icon: "🕺",
  },
];

const playlists = [
  {
    title: "Weekend Watch & Learn",
    description: "Binge-worthy series broken into digestible study arcs.",
    color: "from-fuchsia-500 via-red-500 to-orange-400",
  },
  {
    title: "Express Commute Boost",
    description: "High-energy K-variety clips tailored for 15-minute bursts.",
    color: "from-sky-500 via-blue-500 to-indigo-500",
  },
  {
    title: "Pronunciation Power Hour",
    description: "Focused listening loops crafted with speech coaches.",
    color: "from-emerald-500 via-teal-500 to-cyan-400",
  },
];

const footerLinks = [
  "회사 소개",
  "도움말 센터",
  "학습 로드맵",
  "파트너십",
  "커뮤니티",
  "언어 설정",
  "시청 기기",
  "개인정보 처리방침",
  "이용 약관",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative min-h-screen overflow-hidden bg-neutral-950">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(120deg, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.9) 100%), url(${featured.background})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <header className="flex items-center justify-between px-10 py-6">
            <div className="flex items-center gap-16">
              <span className="text-2xl font-semibold tracking-widest uppercase">
                K-Flow
              </span>
              <nav className="hidden items-center gap-8 text-sm text-neutral-200 md:flex">
                {["홈", "학습 채널", "라이브", "스마트 퀴즈", "마이 플레이리스트"].map(
                  (item) => (
                    <a key={item} href="#" className="transition hover:text-white">
                      {item}
                    </a>
                  ),
                )}
              </nav>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <button className="rounded-full border border-white/20 px-4 py-2 font-medium text-white/80 transition hover:border-white hover:text-white">
                한국어 · EN
              </button>
              <button className="rounded-full bg-white px-4 py-2 font-semibold text-black transition hover:bg-neutral-200">
                7일 무료체험
              </button>
            </div>
          </header>

          <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-8 pb-20 pt-10">
            <div className="max-w-xl space-y-5">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <span className="rounded-full bg-white/20 px-3 py-1">오늘의 스크립트</span>
                <span>TOP 1 in K-Drama Learners</span>
              </div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">{featured.title}</h1>
              <p className="text-lg text-white/80">{featured.subtitle}</p>
              <p className="text-sm text-white/70">{featured.description}</p>
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-4">
                <button className="flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 font-semibold text-white shadow-lg shadow-red-500/30 transition hover:bg-red-400">
                  ▶ 지금 시청 & 학습
                </button>
                <button className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-semibold text-white/90 transition hover:border-white hover:text-white">
                  ⏱ 5분 요약 미리보기
                </button>
                <button className="flex items-center gap-2 rounded-full border border-white/0 bg-white/10 px-5 py-3 font-semibold text-white/90 backdrop-blur transition hover:bg-white/20">
                  ☆ 레슨에 추가
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="relative -mt-24 space-y-16 bg-gradient-to-b from-black via-neutral-950 to-black px-6 pb-24 pt-32">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <header className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold">지금 핫한 K-콘텐츠 학습</h2>
              <p className="text-sm text-neutral-400">
                실시간 학습 지표 기반 추천으로 동기부터 발음까지 모두 챙겨보세요.
              </p>
            </div>
            <button className="text-sm font-semibold text-red-400 transition hover:text-red-300">
              전체 TOP 20 보기 →
            </button>
          </header>

          <div className="grid gap-4 md:grid-cols-4">
            {trendingShows.map((show) => (
              <div
                key={show.id}
                className="group rounded-2xl bg-gradient-to-br from-white/10 via-white/[0.08] to-white/5 p-4 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:shadow-red-500/20"
              >
                <div className="mb-4 flex items-center justify-between text-xs text-white/60">
                  <span className="font-semibold uppercase tracking-wider text-red-400">
                    #{show.id.toString().padStart(2, "0")}
                  </span>
                  <span>{show.genre}</span>
                </div>
                <h3 className="text-lg font-semibold">{show.title}</h3>
                <p className="mt-3 text-sm text-white/70">{show.learners}</p>
                <button className="mt-6 w-full rounded-full bg-white/10 py-2 text-sm font-semibold text-white/90 transition hover:bg-red-500 hover:text-white">
                  레슨으로 이동
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl space-y-6">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">맞춤 플레이리스트</h2>
              <p className="text-sm text-neutral-400">
                학습 목표에 맞춘 트랙으로 매일 꾸준히 학습 흐름을 만들어 드려요.
              </p>
            </div>
            <button className="text-sm font-semibold text-white/70 transition hover:text-white">
              추천 새로고침 ↻
            </button>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {playlists.map((playlist) => (
              <div
                key={playlist.title}
                className={`rounded-3xl bg-gradient-to-br ${playlist.color} p-[1px] shadow-lg shadow-black/40`}
              >
                <div className="flex h-full flex-col justify-between rounded-3xl bg-black/80 p-6">
                  <div>
                    <span className="text-xs uppercase tracking-wide text-white/70">
                      Curated Flow
                    </span>
                    <h3 className="mt-2 text-xl font-semibold">{playlist.title}</h3>
                    <p className="mt-3 text-sm text-white/70">{playlist.description}</p>
                  </div>
                  <button className="mt-8 w-full rounded-full bg-white/10 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/20">
                    플레이리스트 시작
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl space-y-6">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">학습 모드 스포트라이트</h2>
            <p className="text-sm text-neutral-400">
              콘텐츠 기반으로 다이내믹하게 연습하고 복습할 수 있는 핵심 레슨 모음입니다.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-4">
            {spotlightLessons.map((lesson) => (
              <article
                key={lesson.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lg shadow-black/40"
              >
                <div
                  className="h-40 bg-cover bg-center transition duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${lesson.image})` }}
                />
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span className="rounded-full bg-white/10 px-2 py-1 font-semibold uppercase tracking-wide text-white/70">
                      {lesson.difficulty}
                    </span>
                    <span>{lesson.duration}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{lesson.title}</h3>
                  <button className="w-full rounded-full bg-red-500/80 py-2 text-sm font-semibold text-white transition hover:bg-red-400">
                    지금 복습하기
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl space-y-6">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">외국인 학습자를 위한 스마트 도구</h2>
            <p className="text-sm text-neutral-400">
              이해도와 발음을 날카롭게 다듬는 툴로 진짜 대화 감각을 만들어 보세요.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            {learningTools.map((tool) => (
              <div
                key={tool.title}
                className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.08] p-6 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-white/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  {tool.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{tool.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{tool.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-6 py-12 text-sm text-white/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <div className="flex flex-wrap gap-4">
            {footerLinks.map((link) => (
              <a key={link} href="#" className="transition hover:text-white">
                {link}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/40">
            <span>© {new Date().getFullYear()} K-Flow Labs. All rights reserved.</span>
            <span>학습 시간대: GMT+9 · 한국 서버 최적화</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
