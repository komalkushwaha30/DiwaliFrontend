import React, { useEffect, useState, useRef } from "react";

export default function App() {
  const [followers, setFollowers] = useState(0);
  const [recent, setRecent] = useState(["rahul_k", "neha.dev", "ani_201", "radhika.codes"]);
  const [loading, setLoading] = useState(true);

  // milestones
  
const milestones = [
  { id: "tcs", label: "TCS - Top Interview Questions (PDF)", target: 61, files: ["/assets/TCS.pdf"] },
  { id: "wipro", label: "Wipro - Top Interview Questions (PDF)", target: 61, files: ["/assets/Wirpo.pdf", "/assets/TCS.pdf"] },
  { id: "amazon", label: "Amazon - Top Interview Questions (PDF)", target: 180, files: ["amazon-top-questions.pdf"] },
  { id: "google", label: "Google - Top Interview Questions (PDF)", target: 240, files: ["google-top-questions.pdf"] },
];


  const endDate = useRef(new Date(Date.now() + 1000 * 60 * 60 * 24 * 9));
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(endDate.current));

  // 🔹 Fetch follower count from backend API
  useEffect(() => {
    const fetchFollowers = async () => {
      try {
        // 👇 THIS LINE IS UPDATED
        const res = await fetch("http://localhost:3000/getFollowers");
        const data = await res.json();
        setFollowers(data.followers || 0);
      } catch (err) {
        console.error("Error fetching follower count:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFollowers();
    const interval = setInterval(fetchFollowers, 30000); // update every 30 sec
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft(endDate.current)), 1000);
    return () => clearInterval(t);
  }, []);

  const finalTarget = milestones[milestones.length - 1].target;
  const progress = Math.min(100, Math.round((followers / finalTarget) * 100));

  return (
    <div className="min-h-screen bg-white text-[#171710] p-6 flex items-start justify-center">
      <div className="w-full max-w-5xl">

        {/* HEADER */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Diwali Dhamaka Offer 
            </h1>
            <p className="mt-1 text-sm text-gray-700">
              Follow <span className="font-semibold text-yellow-500">@digimationflight</span> on Instagram to unlock exclusive interview PDFs — start with TCS. Limited time only!
            </p>
          </div>

          {/* Live Follower Count */}
          <div className="flex items-center gap-3">
            <div className="bg-[#fff] border border-gray-200 rounded-lg px-4 py-3 shadow-sm text-center">
              <div className="text-xs text-gray-500">Followers</div>
              <div className="text-2xl font-bold">
                {loading ? "Loading..." : followers.toLocaleString()}
              </div>
            </div>

            {/* Instagram Follow Button */}
            <a
              href="https://www.instagram.com/digimationflight/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md font-medium bg-yellow-400 hover:bg-yellow-500 focus:ring-2 focus:ring-yellow-300"
            >
              Follow on Instagram
            </a>
          </div>
        </header>

        {/* PROGRESS BAR */}
        <section className="bg-white border border-gray-100 rounded-2xl p-5 shadow-lg mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <div className="w-full">
                  <div className="flex justify-between mb-2">
                    <div className="text-sm font-medium">Campaign progress</div>
                    <div className="text-sm font-semibold">{progress}%</div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                    <div
                      className="h-4 rounded-full transition-all duration-700"
                      style={{
                        width: `${progress}%`,
                        background: "linear-gradient(90deg,#f6d365,#fda085)",
                      }}
                    />
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    Next unlock: {nextMilestoneLabel(followers, milestones)}
                  </div>
                </div>

                <div className="w-[140px] text-right">
                  <div className="text-xs text-gray-500">Ends in</div>
                  <div className="font-semibold">{formatTimeLeft(timeLeft)}</div>
                </div>
              </div>
            </div>

            {/* Recent Followers */}
            <div className="w-full sm:w-[320px]">
              <div className="mt-3 text-xs text-gray-600">Recent followers</div>
              <div className="mt-2 flex gap-2 flex-wrap">
                {recent.map((r, i) => (
                  <div key={i} className="px-3 py-1 rounded-full bg-gray-100 text-sm">
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MILESTONES */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {milestones.map((m) => {
            const unlocked = followers >= m.target;
            return (
              <article
                key={m.id}
                className={`relative bg-white border ${
                  unlocked ? "border-yellow-300 shadow-sm" : "border-gray-100"
                } p-4 rounded-xl`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-14 h-14 rounded-lg flex items-center justify-center text-xl font-bold ${
                        unlocked ? "bg-yellow-200" : "bg-gray-100"
                      }`}
                    >
                      {unlocked ? "🔓" : "🔒"}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{m.label}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Unlocks at <span className="font-medium">{m.target}</span> followers
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1">
                        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-3 rounded-full transition-all duration-700"
                            style={{
                              width: `${Math.min(100, Math.round((followers / m.target) * 100))}%`,
                              background: unlocked
                                ? "linear-gradient(90deg,#f6d365,#fda085)"
                                : "#e5e7eb",
                            }}
                          />
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {Math.max(0, m.target - followers)} to unlock
                        </div>
                      </div>

                      {unlocked ? (
                        <div className="flex flex-col gap-1">
                          {m.files.map((f) => (
                            <a
                              key={f}
                              href={f} // 👈 Change this
  download // 👈 Add this
                              className="px-3 py-1 rounded-md border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50"
                            >
                              {f}
                            </a>
                          ))}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-500">Locked</div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}

// Helper functions
function getTimeLeft(end) {
  const diff = Math.max(0, end - new Date());
  const sec = Math.floor((diff / 1000) % 60);
  const min = Math.floor((diff / 1000 / 60) % 60);
  const hrs = Math.floor((diff / 1000 / 60 / 60) % 24);
  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  return { days, hrs, min, sec };
}

function formatTimeLeft(t) {
  return `${t.days}d ${t.hrs}h ${t.min}m`;
}

function nextMilestoneLabel(followers, milestones) {
  const next = milestones.find((m) => followers < m.target);
  if (!next) return "All unlocked 🎉";
  return `${next.label} in ${Math.max(0, next.target - followers)} followers`;
}