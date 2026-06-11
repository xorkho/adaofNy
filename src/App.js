import { useState } from "react";

const TEAL = "#0E9F7E";
const NAVY = "#0A1628";
const MINT = "#E8F5F0";
const GRAY_BG = "#F7F8FA";
const WHITE = "#FFFFFF";

const styles = {
  // Reset & base
  page: {
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: NAVY,
    background: WHITE,
    margin: 0,
    padding: 0,
    overflowX: "hidden",
  },

  // NAV
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: WHITE,
    borderBottom: "1px solid #E5E7EB",
    padding: "0 5vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 64,
  },
  navLogo: {
    fontWeight: 700,
    fontSize: 17,
    color: NAVY,
    letterSpacing: "-0.3px",
  },
  navLogoAccent: { color: TEAL },
  navCta: {
    background: TEAL,
    color: WHITE,
    border: "none",
    borderRadius: 8,
    padding: "9px 20px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    letterSpacing: "0.2px",
  },

  // HERO
  hero: {
    background: `linear-gradient(135deg, ${NAVY} 0%, #122040 100%)`,
    padding: "80px 5vw 72px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    maxWidth: "100%",
  },
  heroBadge: {
    background: "rgba(14,159,126,0.18)",
    color: "#5EEAD4",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    padding: "5px 14px",
    borderRadius: 20,
    marginBottom: 24,
    display: "inline-block",
  },
  heroHeadline: {
    color: WHITE,
    fontSize: "clamp(36px, 6vw, 58px)",
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: "-1.5px",
    marginBottom: 20,
    maxWidth: 640,
  },
  heroAccent: { color: "#5EEAD4" },
  heroSub: {
    color: "#94A3B8",
    fontSize: "clamp(15px, 2vw, 18px)",
    lineHeight: 1.7,
    maxWidth: 520,
    marginBottom: 36,
  },
  heroBtns: { display: "flex", gap: 12, flexWrap: "wrap" },
  heroBtnPrimary: {
    background: TEAL,
    color: WHITE,
    border: "none",
    borderRadius: 10,
    padding: "14px 28px",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    letterSpacing: "0.2px",
  },
  heroBtnSecondary: {
    background: "transparent",
    color: WHITE,
    border: "1.5px solid rgba(255,255,255,0.3)",
    borderRadius: 10,
    padding: "14px 28px",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
  },
  heroStats: {
    display: "flex",
    gap: 40,
    marginTop: 52,
    flexWrap: "wrap",
  },
  heroStat: { display: "flex", flexDirection: "column", gap: 4 },
  heroStatNum: {
    color: WHITE,
    fontSize: 28,
    fontWeight: 800,
    letterSpacing: "-1px",
  },
  heroStatLabel: { color: "#64748B", fontSize: 13, fontWeight: 500 },

  // TRUST BAR
  trustBar: {
    background: MINT,
    padding: "20px 5vw",
    display: "flex",
    gap: 32,
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  trustItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    fontWeight: 600,
    color: "#0F5742",
  },
  trustDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: TEAL,
    flexShrink: 0,
  },

  // SECTION
  section: { padding: "72px 5vw" },
  sectionGray: { padding: "72px 5vw", background: GRAY_BG },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: TEAL,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: "clamp(26px, 4vw, 38px)",
    fontWeight: 800,
    letterSpacing: "-0.8px",
    lineHeight: 1.2,
    color: NAVY,
    marginBottom: 16,
    maxWidth: 560,
  },
  sectionSub: {
    fontSize: 16,
    color: "#64748B",
    lineHeight: 1.7,
    maxWidth: 540,
    marginBottom: 48,
  },

  // SERVICES GRID
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 20,
  },
  serviceCard: {
    background: WHITE,
    border: "1px solid #E5E7EB",
    borderRadius: 14,
    padding: "28px 24px",
    transition: "box-shadow 0.2s",
  },
  serviceIcon: { fontSize: 28, marginBottom: 14 },
  serviceTitle: { fontWeight: 700, fontSize: 16, color: NAVY, marginBottom: 8 },
  serviceDesc: { fontSize: 14, color: "#64748B", lineHeight: 1.65 },

  // WHY US
  whyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginTop: 8,
  },
  whyCard: {
    background: WHITE,
    borderRadius: 12,
    padding: "22px 20px",
    borderLeft: `3px solid ${TEAL}`,
  },
  whyTitle: { fontWeight: 700, fontSize: 15, color: NAVY, marginBottom: 6 },
  whyDesc: { fontSize: 13, color: "#64748B", lineHeight: 1.6 },

  // DOCTOR
  doctorSection: {
    background: NAVY,
    padding: "72px 5vw",
    display: "flex",
    gap: 48,
    alignItems: "center",
    flexWrap: "wrap",
  },
  doctorText: { flex: 1, minWidth: 280 },
  doctorBadge: {
    background: "rgba(14,159,126,0.18)",
    color: "#5EEAD4",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    padding: "4px 12px",
    borderRadius: 20,
    marginBottom: 20,
    display: "inline-block",
  },
  doctorName: {
    color: WHITE,
    fontSize: "clamp(24px, 4vw, 36px)",
    fontWeight: 800,
    letterSpacing: "-0.8px",
    marginBottom: 16,
  },
  doctorDesc: {
    color: "#94A3B8",
    fontSize: 15,
    lineHeight: 1.75,
    marginBottom: 24,
  },
  doctorCreds: { display: "flex", flexDirection: "column", gap: 10 },
  doctorCred: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: "#CBD5E1",
    fontSize: 14,
  },
  credCheck: { color: TEAL, fontWeight: 700, fontSize: 16 },

  // PROCESS
  processSteps: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 20,
    marginTop: 8,
  },
  processStep: {
    background: WHITE,
    border: "1px solid #E5E7EB",
    borderRadius: 14,
    padding: "24px 20px",
    position: "relative",
  },
  processNum: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: MINT,
    color: TEAL,
    fontWeight: 800,
    fontSize: 15,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  processTitle: { fontWeight: 700, fontSize: 15, color: NAVY, marginBottom: 6 },
  processDesc: { fontSize: 13, color: "#64748B", lineHeight: 1.6 },

  // FAQ
  faqItem: {
    borderBottom: "1px solid #E5E7EB",
    padding: "20px 0",
    cursor: "pointer",
  },
  faqQ: {
    fontWeight: 600,
    fontSize: 15,
    color: NAVY,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  faqA: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 1.7,
    marginTop: 12,
  },
  faqIcon: { color: TEAL, fontSize: 20, fontWeight: 700, flexShrink: 0 },

  // CTA SECTION
  ctaSection: {
    background: `linear-gradient(135deg, ${TEAL} 0%, #0B7A5E 100%)`,
    padding: "72px 5vw",
    textAlign: "center",
  },
  ctaTitle: {
    color: WHITE,
    fontSize: "clamp(28px, 5vw, 42px)",
    fontWeight: 800,
    letterSpacing: "-1px",
    marginBottom: 14,
  },
  ctaSub: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 17,
    marginBottom: 36,
    maxWidth: 500,
    margin: "0 auto 36px",
  },
  ctaBtns: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
  },
  ctaBtnWhite: {
    background: WHITE,
    color: TEAL,
    border: "none",
    borderRadius: 10,
    padding: "14px 28px",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
  },
  ctaBtnOutline: {
    background: "transparent",
    color: WHITE,
    border: "2px solid rgba(255,255,255,0.5)",
    borderRadius: 10,
    padding: "14px 28px",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
  },

  // FOOTER
  footer: {
    background: NAVY,
    padding: "40px 5vw",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 16,
  },
  footerLogo: { color: WHITE, fontWeight: 700, fontSize: 15 },
  footerLinks: {
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
  },
  footerLink: { color: "#64748B", fontSize: 13, cursor: "pointer" },
  footerCopy: { color: "#334155", fontSize: 12 },
};

const services = [
  {
    icon: "💉",
    title: "IV Sedation",
    desc: "Deep relaxation sedation administered intravenously. You'll feel calm, comfortable, and have little memory of the procedure.",
  },
  {
    icon: "😴",
    title: "Sleep Dentistry",
    desc: "Complete your dental treatment while you sleep. Perfect for patients with severe anxiety or complex procedures.",
  },
  {
    icon: "👶",
    title: "Pediatric Sedation",
    desc: "Gentle, safe sedation for children who need dental work but struggle with fear or cooperation.",
  },
  {
    icon: "🏥",
    title: "We Come To You",
    desc: "We travel to your dentist's office — bringing all necessary equipment. No need to visit a separate facility.",
  },
  {
    icon: "🦷",
    title: "Adult Patients",
    desc: "Serving adults with dental phobia, special needs, or those requiring extensive treatment in fewer visits.",
  },
  {
    icon: "🚑",
    title: "Emergency Support",
    desc: "Our ACLS/BLS certified EMT staff ensures your safety throughout every procedure.",
  },
];

const whyUs = [
  { title: "Board Certified", desc: "Dr. Joseph is fully board certified in dental anesthesiology." },
  { title: "We Travel To You", desc: "No extra trips — we come to your dentist's office with all equipment." },
  { title: "Pain Free Care", desc: "Our sole focus is making dental treatment completely pain and anxiety free." },
  { title: "Rapid Treatment", desc: "Complete more dental work in fewer visits with sedation dentistry." },
  { title: "Constant Contact", desc: "Direct concierge access to Dr. Joseph and his staff throughout care." },
  { title: "EMT Certified Staff", desc: "Full ACLS/BLS emergency response capability at every appointment." },
];

const process = [
  { num: "01", title: "Free Consultation", desc: "Call or email us to discuss your dental anxiety and treatment needs." },
  { num: "02", title: "Coordinate with Your Dentist", desc: "We contact your dentist directly and schedule a combined appointment." },
  { num: "03", title: "We Arrive Ready", desc: "Our team arrives at your dental office with all anesthesia equipment." },
  { num: "04", title: "Relax & Recover", desc: "You wake up with your dental work done — calm, safe, and pain free." },
];

const faqs = [
  { q: "Is dental sedation safe?", a: "Yes. Dr. Joseph is board certified in dental anesthesiology with years of experience. Our staff are ACLS/BLS certified EMTs who monitor you throughout the entire procedure." },
  { q: "Do I need to visit your office?", a: "No — that's what makes us unique. We travel to your dentist's office with all necessary equipment. You never have to go to a separate facility." },
  { q: "How much does sedation dentistry cost?", a: "Costs vary depending on the length of treatment and type of sedation needed. Contact us for a personalized quote — many patients find it's covered partially by insurance." },
  { q: "How long does recovery take?", a: "Most patients recover within a few hours. You'll need someone to drive you home. We provide detailed post-procedure care instructions for a smooth recovery." },
  { q: "Can children receive sedation?", a: "Yes. We specialize in pediatric sedation for children who are anxious or unable to cooperate with dental treatment." },
];

export default function App() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={styles.page}>
      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}>
          ADA <span style={styles.navLogoAccent}>of NY</span>
        </div>
        <a href="tel:5162369271">
          <button style={styles.navCta}>📞 Call (516) 236-9271</button>
        </a>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <span style={styles.heroBadge}>Dental Anesthesia · New York</span>
        <h1 style={styles.heroHeadline}>
          No Fear.{" "}
          <span style={styles.heroAccent}>No Pain.</span>
          <br />
          Just Care.
        </h1>
        <p style={styles.heroSub}>
          Dr. Jason Joseph brings board-certified dental anesthesia directly to
          your dentist's office — so you can finally get the dental care you
          need, completely anxiety-free.
        </p>
        <div style={styles.heroBtns}>
          <a href="tel:5162369271">
            <button style={styles.heroBtnPrimary}>Book a Consultation</button>
          </a>
          <a href="tel:5167546187">
            <button style={styles.heroBtnSecondary}>Scheduling Line →</button>
          </a>
        </div>
        <div style={styles.heroStats}>
          {[
            { num: "100%", label: "Pain Free Procedures" },
            { num: "Board", label: "Certified Doctor" },
            { num: "NYC", label: "Wide Service Area" },
            { num: "EMT", label: "Certified Staff" },
          ].map((s) => (
            <div key={s.label} style={styles.heroStat}>
              <span style={styles.heroStatNum}>{s.num}</span>
              <span style={styles.heroStatLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={styles.trustBar}>
        {[
          "Board Certified Anesthesiologist",
          "We Travel To Your Dentist",
          "ACLS/BLS EMT Staff",
          "Adult & Pediatric Patients",
          "Pain Free Guarantee",
        ].map((t) => (
          <div key={t} style={styles.trustItem}>
            <div style={styles.trustDot} />
            {t}
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section style={styles.section}>
        <div style={styles.sectionLabel}>Our Services</div>
        <h2 style={styles.sectionTitle}>
          Everything you need for a fear-free dental experience
        </h2>
        <p style={styles.sectionSub}>
          We specialize in making dental care accessible for patients who
          struggle with anxiety, fear, or complex treatment needs.
        </p>
        <div style={styles.servicesGrid}>
          {services.map((s) => (
            <div key={s.title} style={styles.serviceCard}>
              <div style={styles.serviceIcon}>{s.icon}</div>
              <div style={styles.serviceTitle}>{s.title}</div>
              <div style={styles.serviceDesc}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section style={styles.sectionGray}>
        <div style={styles.sectionLabel}>Why Choose Us</div>
        <h2 style={styles.sectionTitle}>
          What makes Ambulatory Dental Anesthesia different
        </h2>
        <div style={styles.whyGrid}>
          {whyUs.map((w) => (
            <div key={w.title} style={styles.whyCard}>
              <div style={styles.whyTitle}>{w.title}</div>
              <div style={styles.whyDesc}>{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTOR */}
      <section style={styles.doctorSection}>
        <div style={styles.doctorText}>
          <span style={styles.doctorBadge}>Meet Your Doctor</span>
          <h2 style={styles.doctorName}>Dr. Jason L. Joseph</h2>
          <p style={styles.doctorDesc}>
            Dr. Joseph is a board-certified dental anesthesiologist dedicated to
            making dental care accessible for every patient — regardless of
            fear, anxiety, or medical complexity. He travels directly to dental
            offices across New York so patients never have to leave their
            trusted dentist.
          </p>
          <div style={styles.doctorCreds}>
            {[
              "Board Certified in Dental Anesthesiology",
              "Extensive experience with anxious & special needs patients",
              "ACLS/BLS Certified — highest safety standards",
              "Concierge-level access — direct contact with the doctor",
              "Pediatric & adult sedation specialist",
            ].map((c) => (
              <div key={c} style={styles.doctorCred}>
                <span style={styles.credCheck}>✓</span> {c}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 260,
            background: "rgba(14,159,126,0.08)",
            borderRadius: 20,
            padding: "36px 28px",
            border: "1px solid rgba(14,159,126,0.2)",
          }}
        >
          <div
            style={{ color: "#5EEAD4", fontSize: 13, fontWeight: 700, marginBottom: 20, letterSpacing: "1px", textTransform: "uppercase" }}
          >
            Contact Dr. Joseph
          </div>
          {[
            { label: "Direct Line", val: "(516) 236-9271" },
            { label: "Scheduling", val: "(516) 754-6187" },
            { label: "Fax", val: "(516) 453-6005" },
            { label: "Email", val: "info@adaofny.com" },
          ].map((c) => (
            <div
              key={c.label}
              style={{ marginBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: 16 }}
            >
              <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 }}>
                {c.label}
              </div>
              <div style={{ color: WHITE, fontWeight: 600, fontSize: 15 }}>{c.val}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section style={styles.section}>
        <div style={styles.sectionLabel}>How It Works</div>
        <h2 style={styles.sectionTitle}>Simple process, stress-free experience</h2>
        <p style={styles.sectionSub}>
          From your first call to waking up with your dental work done — here's
          exactly what to expect.
        </p>
        <div style={styles.processSteps}>
          {process.map((p) => (
            <div key={p.num} style={styles.processStep}>
              <div style={styles.processNum}>{p.num}</div>
              <div style={styles.processTitle}>{p.title}</div>
              <div style={styles.processDesc}>{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={styles.sectionGray}>
        <div style={styles.sectionLabel}>FAQs</div>
        <h2 style={styles.sectionTitle}>Common questions about dental sedation</h2>
        <div style={{ maxWidth: 680 }}>
          {faqs.map((f, i) => (
            <div
              key={i}
              style={styles.faqItem}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div style={styles.faqQ}>
                {f.q}
                <span style={styles.faqIcon}>{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && <div style={styles.faqA}>{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready for pain-free dental care?</h2>
        <p style={styles.ctaSub}>
          Call us today — Dr. Joseph and his team are ready to help you get the
          dental treatment you need, completely fear-free.
        </p>
        <div style={styles.ctaBtns}>
          <a href="tel:5162369271">
            <button style={styles.ctaBtnWhite}>📞 Call (516) 236-9271</button>
          </a>
          <a href="mailto:info@adaofny.com">
            <button style={styles.ctaBtnOutline}>Email Us →</button>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          ADA <span style={{ color: TEAL }}>of NY</span>
          <div style={{ color: "#334155", fontSize: 12, fontWeight: 400, marginTop: 4 }}>
            Ambulatory Dental Anesthesia of New York
          </div>
        </div>
        <div style={styles.footerLinks}>
          {["About", "Services", "FAQs", "For Dentists", "Contact"].map((l) => (
            <span key={l} style={styles.footerLink}>{l}</span>
          ))}
        </div>
        <div style={styles.footerCopy}>© 2025 ADA of NY · All rights reserved</div>
      </footer>
    </div>
  );
}