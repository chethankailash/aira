import ParticleCanvas from "./components/ParticleCanvas";
import StarField from "./components/StarField";
import Countdown from "./components/Countdown";
import ScrollReveal from "./components/ScrollReveal";
import VenueMap from "./components/VenueMap";

export default function Home() {
  return (
    <>
      <ParticleCanvas />

      {/* ===== PARTY BANNER ===== */}
      <div
        style={{
          background: "linear-gradient(90deg,#e91e8c,#ff6b9d,#ffd700,#ff6b9d,#e91e8c)",
          backgroundSize: "200% auto",
          animation: "shimmer 3s linear infinite",
          padding: "12px 0",
          overflow: "hidden",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div className="banner-track">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              style={{
                whiteSpace: "nowrap",
                padding: "0 40px",
                fontWeight: 800,
                fontSize: "0.95rem",
                color: "white",
                letterSpacing: "3px",
                textTransform: "uppercase",
                textShadow: "1px 1px 3px rgba(0,0,0,0.25)",
              }}
            >
              🧚 You&apos;re Invited &nbsp;&nbsp;•&nbsp;&nbsp; 🎂 Aira&apos;s
              1st Birthday &nbsp;&nbsp;•&nbsp;&nbsp; 🌸 8th March 2026
              &nbsp;&nbsp;•&nbsp;&nbsp; ✨ 5:00 PM Onwards &nbsp;&nbsp;•&nbsp;&nbsp;
              🍄 Fairy Tale Celebration &nbsp;&nbsp;•&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ===== HERO SECTION ===== */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #1a0533 0%, #2d0f45 15%, #1a3a1a 38%, #2d5a27 52%, #d4789a 72%, #fde8f0 100%)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <StarField />

        {/* Floating Fairies */}
        <span
          className="floating-fairy"
          style={{ top: "14%", left: "4%", fontSize: "2.2rem", "--anim-duration": "4s" } as React.CSSProperties}
        >
          🧚
        </span>
        <span
          className="floating-fairy"
          style={{ top: "22%", right: "5%", fontSize: "2.2rem", "--anim-duration": "5s", "--anim-delay": "-1.5s" } as React.CSSProperties}
        >
          🧚‍♀️
        </span>
        <span
          className="floating-fairy"
          style={{ top: "55%", left: "3%", fontSize: "1.8rem", "--anim-duration": "6s", "--anim-delay": "-2s" } as React.CSSProperties}
        >
          🦋
        </span>
        <span
          className="floating-fairy"
          style={{ top: "50%", right: "4%", fontSize: "1.8rem", "--anim-duration": "4.5s", "--anim-delay": "-0.8s" } as React.CSSProperties}
        >
          🌸
        </span>

        {/* Mushrooms */}
        <span
          className="sway-emoji"
          style={{ bottom: "4%", left: "2%", fontSize: "3rem", "--anim-duration": "3s" } as React.CSSProperties}
        >
          🍄
        </span>
        <span
          className="sway-emoji"
          style={{ bottom: "4%", right: "3%", fontSize: "3rem", "--anim-duration": "3.5s", "--anim-delay": "-1s" } as React.CSSProperties}
        >
          🍄
        </span>
        <span
          className="sway-emoji"
          style={{ bottom: "8%", left: "18%", fontSize: "2rem", "--anim-duration": "2.8s", "--anim-delay": "-0.5s" } as React.CSSProperties}
        >
          🍄
        </span>
        <span
          className="sway-emoji"
          style={{ bottom: "7%", right: "20%", fontSize: "2.2rem", "--anim-duration": "3.2s", "--anim-delay": "-1.5s" } as React.CSSProperties}
        >
          🍄
        </span>

        {/* Sparkles */}
        {[
          { top: "18%", left: "28%", dur: "2s", del: "0s", emoji: "✨" },
          { top: "28%", right: "22%", dur: "2.5s", del: "-0.5s", emoji: "⭐" },
          { top: "65%", left: "12%", dur: "3s", del: "-1s", emoji: "✨" },
          { top: "48%", right: "18%", dur: "2s", del: "-1.5s", emoji: "🌟" },
          { top: "8%", right: "32%", dur: "2.5s", del: "-0.8s", emoji: "✨" },
        ].map((s, i) => (
          <span
            key={i}
            className="sparkle-dot"
            style={{
              top: s.top,
              left: ("left" in s) ? s.left : undefined,
              right: ("right" in s) ? s.right : undefined,
              fontSize: "1.4rem",
              "--anim-duration": s.dur,
              "--anim-delay": s.del,
            } as React.CSSProperties}
          >
            {s.emoji}
          </span>
        ))}

        {/* Lanterns */}
        <span
          className="floating-emoji"
          style={{ top: "8%", left: "12%", fontSize: "2.5rem", "--anim-duration": "4s", "--anim-delay": "-2s" } as React.CSSProperties}
        >
          🏮
        </span>
        <span
          className="floating-emoji"
          style={{ top: "10%", right: "14%", fontSize: "2.5rem", "--anim-duration": "5s", "--anim-delay": "-1s" } as React.CSSProperties}
        >
          🏮
        </span>

        {/* Hero Content */}
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "800px", width: "100%" }}>

          {/* Fairy icon */}
          <div
            style={{
              fontSize: "clamp(3rem, 8vw, 5rem)",
              animation: "float 3s ease-in-out infinite",
              display: "inline-block",
              marginBottom: "10px",
            }}
          >
            🧚‍♀️
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(1.4rem, 4vw, 2.3rem)",
              color: "#ffd700",
              textShadow: "0 0 20px rgba(255,215,0,0.8), 0 0 40px rgba(255,215,0,0.4)",
              marginBottom: "8px",
              animation: "fadeInDown 1s ease both",
            }}
          >
            Our Little Fairy is Turning One!
          </p>

          {/* Main Title */}
          <h1
            className="shimmer-text"
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(4.5rem, 14vw, 10rem)",
              fontWeight: 700,
              lineHeight: 1,
              animation: "shimmer 3s linear infinite, fadeInUp 1s ease 0.3s both",
              marginBottom: 0,
            }}
          >
            Aira&apos;s
          </h1>

          <h2
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(2.5rem, 9vw, 6.5rem)",
              fontWeight: 700,
              color: "#ff6b9d",
              textShadow: "0 0 30px rgba(255,107,157,0.9), 3px 3px 0 #c9a227",
              animation: "fadeInUp 1s ease 0.5s both",
              lineHeight: 1,
              marginBottom: "16px",
            }}
          >
            1st Birthday
          </h2>

          {/* Divider */}
          <div style={{ fontSize: "1.8rem", margin: "16px 0", opacity: 0.9 }}>
            🌸 🦋 🌸
          </div>

          {/* Countdown */}
          <div style={{ margin: "24px 0" }}>
            <Countdown />
          </div>

          {/* CTA */}
          <a href="#details" className="fairy-btn" style={{ fontFamily: "var(--font-nunito)" }}>
            Join The Celebration! 🎉
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "28px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.65)",
            textAlign: "center",
            animation: "bounce-icon 2s ease-in-out infinite",
          }}
        >
          <div style={{ fontSize: "0.75rem", letterSpacing: "3px", marginBottom: "4px" }}>SCROLL</div>
          <div style={{ fontSize: "1.4rem" }}>↓</div>
        </div>
      </section>

      {/* ===== DETAILS SECTION ===== */}
      <section
        id="details"
        style={{
          background: "linear-gradient(180deg, #fde8f0, #fff9f0, #fde8f0)",
          padding: "90px 20px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Corner flowers */}
        {["top: 20px; left: 20px", "top: 20px; right: 20px", "bottom: 20px; left: 20px", "bottom: 20px; right: 20px"].map(
          (pos, i) => (
            <span
              key={i}
              style={{
                ...Object.fromEntries(
                  pos.split(";").map((p) => {
                    const [k, v] = p.trim().split(":");
                    return [k.trim(), v.trim()];
                  })
                ),
                position: "absolute",
                fontSize: "2.8rem",
                opacity: 0.25,
              }}
            >
              {i < 2 ? "🌸" : "🌺"}
            </span>
          )
        )}

        <ScrollReveal>
          <h2
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#e91e8c",
              textAlign: "center",
              marginBottom: "55px",
              textShadow: "2px 2px 0 rgba(255,215,0,0.3)",
            }}
          >
            🌸 Party Details 🌸
          </h2>
        </ScrollReveal>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "25px",
            justifyContent: "center",
            maxWidth: "950px",
            margin: "0 auto",
          }}
        >
          {[
            { icon: "📅", label: "Date", value: "Sunday", sub: "8th March, 2026", delay: 0 },
            { icon: "🕔", label: "Time", value: "5:00 PM", sub: "Onwards", delay: 100 },
            { icon: "📍", label: "Venue", value: "1B Dittmer Ln", sub: "Lindenhurst, IL 60046", delay: 200 },
          ].map((card) => (
            <ScrollReveal key={card.label} delay={card.delay}>
              <div className="detail-card" style={{ minWidth: "220px", maxWidth: "290px", flex: 1 }}>
                <span
                  style={{
                    fontSize: "3rem",
                    display: "block",
                    marginBottom: "14px",
                    animation: "bounce-icon 2s ease-in-out infinite",
                  }}
                >
                  {card.icon}
                </span>
                <div
                  style={{
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    letterSpacing: "3px",
                    color: "#aaa",
                    marginBottom: "10px",
                    fontFamily: "var(--font-nunito)",
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-dancing-script)",
                    fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
                    color: "#e91e8c",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {card.value}
                </div>
                <div style={{ color: "#666", marginTop: "6px", fontSize: "1rem" }}>
                  {card.sub}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <p
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(1.4rem, 4vw, 2rem)",
              color: "#e91e8c",
              textAlign: "center",
              marginTop: "55px",
            }}
          >
            Please come &amp; bless our little fairy! 🧚‍♀️
          </p>
        </ScrollReveal>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section
        id="venue"
        style={{
          background: "linear-gradient(135deg, #2d0f45, #1e3a1e, #2d0f45)",
          padding: "90px 20px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Floating decorations */}
        <span
          className="floating-fairy"
          style={{ top: "15%", left: "5%", fontSize: "2rem", "--anim-duration": "5s", opacity: 0.7 } as React.CSSProperties}
        >
          🦋
        </span>
        <span
          className="floating-fairy"
          style={{ bottom: "15%", right: "5%", fontSize: "2rem", "--anim-duration": "6s", "--anim-delay": "-2s", opacity: 0.7 } as React.CSSProperties}
        >
          🦋
        </span>
        <span
          className="floating-fairy"
          style={{ top: "10%", right: "10%", fontSize: "2rem", "--anim-duration": "4.5s", opacity: 0.7 } as React.CSSProperties}
        >
          🧚
        </span>

        <ScrollReveal>
          <h2
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#ffd700",
              textAlign: "center",
              marginBottom: "40px",
              textShadow: "0 0 20px rgba(255,215,0,0.5)",
            }}
          >
            📍 Find Us Here 📍
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <VenueMap />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p
            style={{
              fontFamily: "var(--font-dancing-script)",
              fontSize: "clamp(1.3rem, 3vw, 2rem)",
              color: "#fde8f0",
              textAlign: "center",
              marginTop: "28px",
              textShadow: "0 0 10px rgba(255,255,255,0.3)",
            }}
          >
            📍 1B Dittmer Ln, Lindenhurst, IL 60046
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <a
              href="https://maps.google.com/?q=1B+Dittmer+Ln,+Lindenhurst,+IL+60046"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              🗺️ Get Directions
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* ===== MESSAGE SECTION ===== */}
      <section
        id="message"
        style={{
          background: "linear-gradient(135deg, #fde8f0, #fff9f0, #fde8f0)",
          padding: "90px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background flowers */}
        {["10%", "30%", "50%", "70%", "90%"].map((left, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              top: i % 2 === 0 ? "5%" : "85%",
              left,
              fontSize: "2.5rem",
              opacity: 0.12,
              transform: `rotate(${i * 45}deg)`,
            }}
          >
            🌸
          </span>
        ))}

        <ScrollReveal>
          <div style={{ fontSize: "3rem", marginBottom: "20px" }}>🌸 🧚‍♀️ 🌸</div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="message-card" style={{ padding: "50px clamp(25px, 5vw, 55px)" }}>
            <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🎂</div>
            <p
              style={{
                fontFamily: "var(--font-dancing-script)",
                fontSize: "clamp(1.2rem, 2.8vw, 1.7rem)",
                color: "#555",
                lineHeight: 1.9,
              }}
            >
              With hearts full of joy and love, we invite you to celebrate the
              most magical milestone —
              <br />
              <strong style={{ color: "#e91e8c" }}>
                Aira&apos;s very first birthday!
              </strong>
              <br />
              <br />
              Join us for an enchanted fairy tale evening filled with
              <br />
              <strong style={{ color: "#e91e8c" }}>
                love, laughter &amp; little fairy magic!
              </strong>
              <br />
              <br />
              Your blessings mean the world to us. 🌸
            </p>
            <div
              style={{
                marginTop: "30px",
                fontFamily: "var(--font-dancing-script)",
                fontSize: "1.6rem",
                color: "#e91e8c",
              }}
            >
              — With Love 💕
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          background: "linear-gradient(135deg, #1a0533, #2d0f45)",
          padding: "45px 20px",
          textAlign: "center",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.9rem",
          fontFamily: "var(--font-nunito)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-dancing-script)",
            fontSize: "2rem",
            color: "#ffd700",
            textShadow: "0 0 15px rgba(255,215,0,0.5)",
            marginBottom: "10px",
          }}
        >
          Aira&apos;s 1st Birthday 🧚‍♀️
        </div>
        <p style={{ marginBottom: "4px" }}>
          Sunday, 8th March 2026 • 5:00 PM Onwards
        </p>
        <p>1B Dittmer Ln, Lindenhurst, IL 60046</p>
        <div style={{ marginTop: "20px", fontSize: "1.6rem", letterSpacing: "8px" }}>
          🌸 🦋 ✨ 🍄 ✨ 🦋 🌸
        </div>
      </footer>
    </>
  );
}
