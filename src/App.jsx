import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #1f2937 0, #020617 55%, #000 100%)",
        color: "white",
        padding: "2rem 1.25rem",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1120px",
        }}
      >
        {/* Top badge / nav area */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                background:
                  "linear-gradient(135deg,#6366f1,#ec4899)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              📚
            </div>
            <span
              style={{
                fontWeight: 800,
                fontSize: 20,
                letterSpacing: "0.04em",
              }}
            >
              STUDYGENIE
            </span>
          </div>
          <span
            style={{
              fontSize: 12,
              padding: "0.25rem 0.75rem",
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.6)",
              color: "#e5e7eb",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "999px",
                backgroundColor: "#22c55e",
              }}
            />
            Join early • limited beta seats left
          </span>
        </div>

        {/* HERO: text + illustration */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          {/* Left: hero copy */}
          <div>
            <h1
              style={{
                fontSize: "2.8rem",
                lineHeight: 1.05,
                marginBottom: "0.8rem",
              }}
            >
              Study smarter,
              <br />
              not longer.
            </h1>
            <p
              style={{
                fontSize: 18,
                color: "#cbd5f5",
                maxWidth: 480,
                marginBottom: "1.6rem",
              }}
            >
              StudyGenie creates daily study plans, revision quizzes and
              doubt‑clearing summaries for{" "}
              <span style={{ fontWeight: 600 }}>boards, NEET & JEE</span>—in
              minutes, not hours.
            </p>

            {/* Main CTA + secondary */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.8rem",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.6rem",
                  alignItems: "center",
                  flex: "1 1 260px",
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email to get beta access"
                  style={{
                    flex: "1 1 200px",
                    minWidth: 0,
                    padding: "0.85rem 1rem",
                    borderRadius: 999,
                    border: "1px solid rgba(148,163,184,0.9)",
                    background: "rgba(15,23,42,0.95)",
                    color: "white",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "0.85rem 1.5rem",
                    borderRadius: 999,
                    border: "none",
                    background:
                      "linear-gradient(135deg,#22c55e,#16a34a)",
                    color: "#022c22",
                    fontWeight: 800,
                    fontSize: 14,
                    cursor: "pointer",
                    boxShadow:
                      "0 12px 30px rgba(34,197,94,0.45)",
                    whiteSpace: "nowrap",
                  }}
                >
                  Start free beta →
                </button>
              </form>
            </div>

            {submitted && (
              <div
                style={{
                  fontSize: 13,
                  color: "#bbf7d0",
                  marginBottom: "1rem",
                }}
              >
                ✅ You’re on the list! We’ll send your invite as soon as
                StudyGenie opens.
              </div>
            )}

            <p
              style={{
                fontSize: 12,
                color: "#9ca3af",
                marginBottom: "1.6rem",
              }}
            >
              No spam. Just your beta invite & a short onboarding guide.
            </p>

            {/* Social proof strip */}
            <div
              style={{
                borderRadius: 18,
                border: "1px solid rgba(75,85,99,0.9)",
                padding: "0.7rem 1rem",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.8rem",
                alignItems: "center",
                background:
                  "linear-gradient(90deg,rgba(15,23,42,0.8),rgba(15,23,42,0.4))",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#e5e7eb",
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "999px",
                    background:
                      "linear-gradient(135deg,#6366f1,#ec4899)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                  }}
                >
                  ★
                </span>
                Rated 4.9/5 by 200+ early students
              </div>
              <div
                style={{
                  height: 18,
                  width: 1,
                  backgroundColor: "rgba(55,65,81,0.9)",
                }}
              />
              <div
                style={{
                  display: "flex",
                  gap: "0.6rem",
                  fontSize: 11,
                  color: "#9ca3af",
                }}
              >
                <span>CBSE</span>
                <span>NEET</span>
                <span>JEE</span>
                <span>College Exams</span>
              </div>
            </div>
          </div>

          {/* Right: “hero image” – fake app UI card */}
          <div
            style={{
              position: "relative",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 360,
                borderRadius: 24,
                padding: "1.4rem",
                background:
                  "linear-gradient(145deg,rgba(15,23,42,0.95),rgba(17,24,39,0.9))",
                border: "1px solid rgba(148,163,184,0.4)",
                boxShadow:
                  "0 18px 45px rgba(0,0,0,0.7)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "1rem",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    color: "#9ca3af",
                  }}
                >
                  Today&apos;s smart plan
                </span>
                <span
                  style={{
                    fontSize: 11,
                    padding: "0.15rem 0.55rem",
                    borderRadius: 999,
                    border: "1px solid rgba(55,65,81,0.9)",
                    color: "#e5e7eb",
                  }}
                >
                  NEET Physics
                </span>
              </div>

              {/* Plan steps */}
              <div style={{ display: "grid", gap: "0.6rem" }}>
                {[
                  {
                    title: "Revise: Kinematics",
                    time: "25 min • flashcards",
                    color: "#22c55e",
                  },
                  {
                    title: "Practice: 15 MCQs",
                    time: "20 min • mixed difficulty",
                    color: "#6366f1",
                  },
                  {
                    title: "Quick summary",
                    time: "5 min • AI notes",
                    color: "#ec4899",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "0.65rem 0.7rem",
                      borderRadius: 14,
                      border: "1px solid rgba(55,65,81,0.95)",
                      background: "rgba(15,23,42,0.98)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          marginBottom: 2,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "#9ca3af",
                        }}
                      >
                        {item.time}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 8,
                        height: 36,
                        borderRadius: 999,
                        background: item.color,
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div
                style={{
                  marginTop: "1rem",
                  marginBottom: "0.6rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    marginBottom: 4,
                    color: "#9ca3af",
                  }}
                >
                  <span>Today&apos;s progress</span>
                  <span>65%</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 6,
                    borderRadius: 999,
                    background: "rgba(31,41,55,1)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "65%",
                      height: "100%",
                      background:
                        "linear-gradient(90deg,#22c55e,#a3e635)",
                    }}
                  />
                </div>
              </div>

              {/* Mini testimonial */}
              <div
                style={{
                  marginTop: "0.75rem",
                  padding: "0.6rem 0.7rem",
                  borderRadius: 14,
                  background: "rgba(15,23,42,0.9)",
                  border: "1px solid rgba(55,65,81,0.9)",
                  display: "flex",
                  gap: "0.6rem",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "999px",
                    background:
                      "linear-gradient(135deg,#ec4899,#f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                  }}
                >
                  A
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#e5e7eb",
                    }}
                  >
                    &quot;My daily plan is ready in 10 seconds. Feels like a
                    personal tutor.&quot;
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "#9ca3af",
                      marginTop: 2,
                    }}
                  >
                    Ananya • Class 12, NEET aspirant
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Use case section */}
        <div
          style={{
            marginTop: "3rem",
            marginBottom: "2.2rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "1.2rem",
          }}
        >
          <UseCase
            title="Night‑before revision"
            text="Paste your messy chapter notes, get a clean 1‑page summary + important formulas highlighted."
          />
          <UseCase
            title="Daily study planning"
            text="Tell StudyGenie you have 2 hours free. It splits time into revise + practice + test."
          />
          <UseCase
            title="Doubt clearing"
            text="Drop a tough question, get step‑by‑step explanation plus 3 similar practice problems."
          />
        </div>

        {/* Testimonials row */}
        <div
          style={{
            borderRadius: 18,
            border: "1px solid rgba(55,65,81,0.9)",
            padding: "1.1rem 1.2rem",
            display: "grid",
            gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)",
            gap: "1rem",
            background:
              "linear-gradient(90deg,rgba(15,23,42,0.95),rgba(15,23,42,0.7))",
            marginBottom: "1.8rem",
          }}
        >
          <div style={{ fontSize: 13, color: "#e5e7eb" }}>
            <strong>2,300+</strong> study hours tracked during closed beta.  
            Students reported **38% better test scores** on average after 4 weeks.
          </div>
          <div
            style={{
              display: "flex",
              gap: "0.6rem",
              fontSize: 12,
              color: "#9ca3af",
              justifyContent: "flex-end",
              flexWrap: "wrap",
            }}
          >
            <span>⭐⭐⭐⭐⭐ &nbsp; NEET batch – Pune</span>
            <span>⭐⭐⭐⭐⭐ &nbsp; JEE batch – Kota</span>
          </div>
        </div>

        {/* Final CTA */}
        <div
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "#9ca3af",
          }}
        >
          <div style={{ marginBottom: 6 }}>
            Ready to try your first AI‑generated study plan?
          </div>
          <button
            onClick={() => {
              const el = document.querySelector("input[type='email']");
              if (el) el.focus();
            }}
            style={{
              padding: "0.75rem 1.8rem",
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.85)",
              background: "transparent",
              color: "#e5e7eb",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Get instant access link on email
          </button>
        </div>
      </div>
    </div>
  );
}

function UseCase({ title, text }) {
  return (
    <div
      style={{
        padding: "1rem 1.1rem",
        borderRadius: 16,
        background: "rgba(15,23,42,0.95)",
        border: "1px solid rgba(55,65,81,0.9)",
      }}
    >
      <h3
        style={{
          fontSize: 15,
          marginBottom: 6,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 13,
          color: "#cbd5f5",
        }}
      >
        {text}
      </p>
    </div>
  );
}
