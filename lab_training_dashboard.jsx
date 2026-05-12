import { useState } from "react";

const modules = [
  {
    id: 1,
    color: "#0EA5E9",
    bg: "#0EA5E910",
    border: "#0EA5E940",
    icon: "🔬",
    title: "Чанарын Удирдлага",
    subtitle: "ISO/IEC 17025",
    weeks: "1–3-р долоо хоног",
    topics: [
      "ISO/IEC 17025 стандартын бүтэц, шаардлага",
      "Баталгаажуулалт (Accreditation) процесс",
      "Дотоод аудит төлөвлөх, явуулах",
      "Үл тохирол (Non-conformance) илрүүлэх, залруулга",
      "Баримт бичгийн хяналт, LIMS систем",
      "Хэмжилтийн тодорхойгүй байдал (MU) тооцоо",
    ],
    caseStudy: {
      title: "Кейс: Гадаад аудит бэлтгэл",
      scenario:
        "Таны лаборатори 3 сарын дараа ISO/IEC 17025 дахин баталгаажуулалтын аудит өгнө. Дотоод аудитаар 5 үл тохирол илэрсэн: 2 чухал (critical), 3 бага (minor). Аудитын хариуд ямар арга хэмжээний төлөвлөгөө (CAPA) боловсруулах вэ?",
      points: ["CAPA баримт бичиг бэлтгэх", "Хариуцлага хуваарилах", "Дахин давталт гарахгүй байх арга"],
    },
  },
  {
    id: 2,
    color: "#10B981",
    bg: "#10B98110",
    border: "#10B98140",
    icon: "⚗️",
    title: "Техникийн Ахлах Ур Чадвар",
    subtitle: "AAS · ICP · Нүүрсний Химийн Шинжилгээ",
    weeks: "4–6-р долоо хоног",
    topics: [
      "AAS (Атомын шингэлтийн спектрометр) нарийн тохиргоо",
      "ICP-OES / ICP-MS шинжилгээний оновчлол",
      "Нүүрсний нийт хүхэр, чийг, үнс тодорхойлох",
      "Калибрацийн муруй, LOD/LOQ тооцоо",
      "Матриц нөлөөлөл, интерференс арилгах",
      "Эталон уусмал бэлтгэх, хүчинтэй байдал хянах",
    ],
    caseStudy: {
      title: "Кейс: Калибрацийн хазайлт",
      scenario:
        "ICP-OES-ийн Pb шинжилгээний үр дүн мэдэгдэхүйц хазайж байна. Стандарт уусмалын баталгаат хугацаа өнгөрсөн, хэмжилтийн утга хүлээгдэж буй хязгаараас 23% өндөр гарлаа. Та ахлах мэргэжилтнийхээ хувиар яг яаж шийдэх вэ?",
      points: ["Шалтгаан тодорхойлох (Root Cause)", "Сэжиглэгдэх үр дүнгүүдийг тусгаарлах", "Дахин шинжилгээний дэс дараалал"],
    },
  },
  {
    id: 3,
    color: "#F59E0B",
    bg: "#F59E0B10",
    border: "#F59E0B40",
    icon: "👥",
    title: "Удирдлага ба Манлайлал",
    subtitle: "Баг · Ментор · Зохион байгуулалт",
    weeks: "7–9-р долоо хоног",
    topics: [
      "Ажлын хуваарилалт, ачаалал тэнцвэржүүлэх",
      "KPI тогтоох, гүйцэтгэлийн үнэлгээ өгөх",
      "Залуу ажилчдад дадлагажуулах (Mentoring)",
      "Зөрчил, санал зөрөлдөөн шийдвэрлэх",
      "Нэн яаралтай нөхцөлд шийдвэр гаргах",
      "Тайлан боловсруулах, удирдлагад танилцуулах",
    ],
    caseStudy: {
      title: "Кейс: Багийн гүйцэтгэл буурах",
      scenario:
        "Таны багийн дунд мэргэжилтэн сүүлийн 2 сард давтан алдаа гаргаж, дүн шинжилгээний хугацаа хоцорч байна. Бусад гишүүд дарамтанд оров. Удирдагчийн хувиар та энэ нөхцөлд юу хийх вэ? Ярилцлагаа хэрхэн бэлтгэх вэ?",
      points: ["1-on-1 ярилцлага бэлтгэх", "Бүтцийн туслалцаа үзүүлэх", "Дэвших эсвэл зөвлөхийн шийдвэр"],
    },
  },
  {
    id: 4,
    color: "#EF4444",
    bg: "#EF444410",
    border: "#EF444440",
    icon: "🛡️",
    title: "HSE ба Эрсдэлийн Удирдлага",
    subtitle: "Химийн Аюулгүй Ажиллагаа · MSDS · Яаралтай Тусламж",
    weeks: "10–12-р долоо хоног",
    topics: [
      "Химийн хорт бодисын ангилал (GHS/CLP)",
      "MSDS/SDS хяналт, хандах журам",
      "Хувийн хамгаалах хэрэгслийн зөв сонголт",
      "Химийн асгаралт, дутагдлын яаралтай хариу",
      "Эрсдэлийн үнэлгээ (HAZOP, FMEA)",
      "HSE аудит, аваарын сургуулилт удирдах",
    ],
    caseStudy: {
      title: "Кейс: Хүчлийн асгаралт",
      scenario:
        "Ажлын цагт концентраци өндөр HNO₃ уусмал 2 литр асгарч, нэг техникч хурууны үзүүр шатаж, агааржуулалтын систем унтарлаа. Та ахлах мэргэжилтнийхээ хувиар яаралтай арга хэмжээний дарааллыг яг яаж зохион байгуулах вэ?",
      points: ["Яаралтай татан гаргах протокол", "Анхны тусламж үзүүлэх", "Аваарын тайлан бичих (Incident Report)"],
    },
  },
];

const checklistItems = [
  "Би ISO/IEC 17025-ын дотоод аудит дангаараа удирдах чадвартай.",
  "Үл тохирол илэрсэн үед CAPA боловсруулах мэдлэгтэй.",
  "AAS/ICP төхөөрөмжийн калибрацийг тохиргоо хийж чаддаг.",
  "Хэмжилтийн тодорхойгүй байдлыг (Uncertainty) тооцоолох чадвартай.",
  "Ажилтан бүрт хэмжих боломжийн KPI тогтоож чаддаг.",
  "Залуу ажилтанд менторинг хийх арга барилтай.",
  "Химийн хорт бодисын SDS баримтыг тайлбарлах чадвартай.",
  "Химийн асгаралтын үед яаралтай хариу арга хэмжээ авна.",
  "Хэлтсийн гүйцэтгэлийн тайланг удирдлагад танилцуулах чадвартай.",
  "Аваарын сургуулилтыг бие даан зохион байгуулах боломжтой.",
];

const resources = [
  { type: "Стандарт", title: "ISO/IEC 17025:2017", desc: "Туршилтын болон калибрацийн лабораторийн ерөнхий шаардлага", tag: "Заавал" },
  { type: "Ном", title: "Laboratory Quality Management System", desc: "WHO Press — Чанарын удирдлагын системийн гарын авлага", tag: "Санал болгосон" },
  { type: "Ном", title: "Analytical Chemistry (Skoog, West)", desc: "Шинжилгээний химийн суурь онол, арга зүй", tag: "Техникийн" },
  { type: "Гарын авлага", title: "GHS Purple Book (7th Ed.)", desc: "Химийн бодисын аюулын ангилал, шошгоны олон улсын систем", tag: "HSE" },
  { type: "Гарын авлага", title: "IUPAC — Nomenclature of Inorganic Chemistry", desc: "Неорганик химийн нэршлийн олон улсын дүрэм", tag: "Техникийн" },
  { type: "Онлайн", title: "Eurachem/CITAC Guide CG4", desc: "Хэмжилтийн тодорхойгүй байдал тооцооны практик гарын авлага", tag: "Заавал" },
];

const tagColors = {
  "Заавал": "bg-sky-500/20 text-sky-300 border-sky-500/30",
  "Санал болгосон": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "Техникийн": "bg-violet-500/20 text-violet-300 border-violet-500/30",
  "HSE": "bg-red-500/20 text-red-300 border-red-500/30",
};

export default function App() {
  const [activeModule, setActiveModule] = useState(0);
  const [completedWeeks, setCompletedWeeks] = useState([false, false, false, false, false, false, false, false, false, false, false, false]);
  const [checklist, setChecklist] = useState(Array(10).fill(false));
  const [activeTab, setActiveTab] = useState("overview");
  const [caseOpen, setCaseOpen] = useState(false);

  const totalWeeksDone = completedWeeks.filter(Boolean).length;
  const progress = Math.round((totalWeeksDone / 12) * 100);
  const checklistDone = checklist.filter(Boolean).length;

  const mod = modules[activeModule];

  const toggleWeek = (i) => {
    const next = [...completedWeeks];
    next[i] = !next[i];
    setCompletedWeeks(next);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0B0F1A", minHeight: "100vh", color: "#E2E8F0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0B0F1A; } ::-webkit-scrollbar-thumb { background: #2D3748; border-radius: 3px; }
        .tab-btn { transition: all 0.2s; }
        .tab-btn:hover { background: rgba(255,255,255,0.06); }
        .week-btn { transition: all 0.15s; cursor: pointer; }
        .week-btn:hover { transform: scale(1.05); }
        .mod-card { transition: all 0.2s; cursor: pointer; border: 1px solid transparent; }
        .mod-card:hover { transform: translateY(-2px); }
        .check-row { transition: background 0.15s; border-radius: 10px; cursor: pointer; }
        .check-row:hover { background: rgba(255,255,255,0.04); }
        .resource-card { transition: all 0.2s; }
        .resource-card:hover { transform: translateY(-2px); background: rgba(255,255,255,0.06); }
        .case-btn { transition: all 0.2s; }
        .case-btn:hover { opacity: 0.85; }
        .prog-bar-fill { transition: width 0.6s cubic-bezier(0.4,0,0.2,1); }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0F172A 0%, #1A1F35 100%)", borderBottom: "1px solid #1E2A42", padding: "28px 32px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
            <div style={{ background: "linear-gradient(135deg, #0EA5E9, #6366F1)", borderRadius: 12, padding: "8px 12px", fontSize: 22 }}>🧪</div>
            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "#F1F5F9", letterSpacing: "-0.3px" }}>
                Лабораторийн Ахлах Ажилтан Бэлтгэх
              </div>
              <div style={{ fontSize: 13, color: "#64748B", marginTop: 2 }}>12 Долоо хоногийн Мэргэжлийн Хөгжлийн Хөтөлбөр · ISO/IEC 17025</div>
            </div>
          </div>

          {/* Progress */}
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#94A3B8" }}>Нийт явц</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: "#0EA5E9" }}>{progress}% · {totalWeeksDone}/12 долоо хоног</span>
            </div>
            <div style={{ background: "#1E293B", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div className="prog-bar-fill" style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #0EA5E9, #6366F1)", borderRadius: 100 }} />
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
              {completedWeeks.map((done, i) => (
                <button key={i} className="week-btn" onClick={() => toggleWeek(i)}
                  style={{ width: 36, height: 36, borderRadius: 8, border: done ? "1px solid #0EA5E9" : "1px solid #2D3748",
                    background: done ? "#0EA5E920" : "#1E293B", color: done ? "#0EA5E9" : "#475569",
                    fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "#475569", marginTop: 6 }}>↑ Дугаар дээр дарж долоо хоног тэмдэглэх</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 32px 48px" }}>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, background: "#111827", borderRadius: 12, padding: 4, marginBottom: 28, border: "1px solid #1E2A42" }}>
          {[["overview", "📋 Хөтөлбөр"], ["checklist", "✅ Өөрийн Үнэлгээ"], ["resources", "📚 Материалууд"]].map(([key, label]) => (
            <button key={key} className="tab-btn" onClick={() => setActiveTab(key)}
              style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500,
                background: activeTab === key ? "#1E293B" : "transparent",
                color: activeTab === key ? "#E2E8F0" : "#64748B",
                boxShadow: activeTab === key ? "0 1px 4px rgba(0,0,0,0.3)" : "none" }}>
              {label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            {/* Module Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, marginBottom: 28 }}>
              {modules.map((m, i) => (
                <div key={m.id} className="mod-card" onClick={() => setActiveModule(i)}
                  style={{ background: activeModule === i ? m.bg : "#111827", borderRadius: 14, padding: "18px 20px",
                    borderColor: activeModule === i ? m.border : "#1E2A42", border: `1px solid ${activeModule === i ? m.border : "#1E2A42"}` }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>{m.icon}</div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: activeModule === i ? m.color : "#CBD5E1", marginBottom: 4 }}>{m.title}</div>
                  <div style={{ fontSize: 11, color: "#475569" }}>{m.subtitle}</div>
                  <div style={{ marginTop: 10, fontSize: 11, color: activeModule === i ? m.color : "#334155",
                    background: activeModule === i ? m.bg : "#1E293B", borderRadius: 6, padding: "4px 8px", display: "inline-block", border: `1px solid ${activeModule === i ? m.border : "#2D3748"}` }}>
                    {m.weeks}
                  </div>
                </div>
              ))}
            </div>

            {/* Active Module Detail */}
            <div style={{ background: "#111827", borderRadius: 16, border: `1px solid ${mod.border}`, overflow: "hidden" }}>
              <div style={{ background: `linear-gradient(135deg, ${mod.bg}, transparent)`, borderBottom: `1px solid ${mod.border}`, padding: "22px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 32 }}>{mod.icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: mod.color }}>{mod.title}</div>
                    <div style={{ fontSize: 13, color: "#64748B", marginTop: 2 }}>{mod.subtitle} · {mod.weeks}</div>
                  </div>
                </div>
              </div>

              <div style={{ padding: "24px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                {/* Topics */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Хамрах Сэдвүүд</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {mod.topics.map((t, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: mod.color, marginTop: 7, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.5 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Case Study */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Практик Даалгавар</div>
                  <div style={{ background: "#0B0F1A", borderRadius: 12, border: `1px solid ${mod.border}`, padding: "18px 20px" }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 600, color: mod.color, marginBottom: 10 }}>{mod.caseStudy.title}</div>
                    <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6, marginBottom: 14 }}>{mod.caseStudy.scenario}</div>
                    {caseOpen && (
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Авах арга хэмжээ:</div>
                        {mod.caseStudy.points.map((p, i) => (
                          <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                            <div style={{ width: 18, height: 18, borderRadius: "50%", background: mod.bg, border: `1px solid ${mod.border}`, color: mod.color, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                            <span style={{ fontSize: 13, color: "#CBD5E1" }}>{p}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <button className="case-btn" onClick={() => setCaseOpen(!caseOpen)}
                      style={{ marginTop: 12, width: "100%", padding: "9px 0", borderRadius: 8, border: `1px solid ${mod.border}`,
                        background: mod.bg, color: mod.color, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                      {caseOpen ? "▲ Нуух" : "▼ Шийдлийн зөвлөмж харах"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHECKLIST TAB */}
        {activeTab === "checklist" && (
          <div>
            <div style={{ background: "#111827", borderRadius: 16, border: "1px solid #1E2A42", overflow: "hidden" }}>
              <div style={{ padding: "22px 28px", borderBottom: "1px solid #1E2A42", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, color: "#F1F5F9" }}>Өөрийгөө Үнэлэх Хяналтын Хуудас</div>
                  <div style={{ fontSize: 12, color: "#64748B", marginTop: 3 }}>Ахлах мэргэжилтний бэлэн байдлыг шалгана уу</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, color: checklistDone === 10 ? "#10B981" : "#0EA5E9" }}>{checklistDone}/10</div>
                  <div style={{ fontSize: 11, color: "#64748B" }}>гүйцэтгэсэн</div>
                </div>
              </div>
              <div style={{ padding: "8px 16px 16px" }}>
                {checklistItems.map((item, i) => (
                  <div key={i} className="check-row" onClick={() => { const n = [...checklist]; n[i] = !n[i]; setChecklist(n); }}
                    style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 12px" }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, border: checklist[i] ? "2px solid #10B981" : "2px solid #334155",
                      background: checklist[i] ? "#10B98120" : "transparent", display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, marginTop: 1 }}>
                      {checklist[i] && <span style={{ color: "#10B981", fontSize: 14 }}>✓</span>}
                    </div>
                    <div>
                      <span style={{ fontSize: 13, color: checklist[i] ? "#64748B" : "#CBD5E1", textDecoration: checklist[i] ? "line-through" : "none", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  </div>
                ))}
              </div>
              {checklistDone === 10 && (
                <div style={{ margin: "0 16px 16px", padding: "16px 20px", borderRadius: 12, background: "#10B98115", border: "1px solid #10B98140", textAlign: "center" }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>🎉</div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: "#10B981" }}>Бүх шаардлагыг хангасан байна!</div>
                  <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>Та ахлах мэргэжилтний үүрэг гүйцэтгэхэд бэлэн болсон.</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESOURCES TAB */}
        {activeTab === "resources" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
              {resources.map((r, i) => (
                <div key={i} className="resource-card" style={{ background: "#111827", borderRadius: 14, border: "1px solid #1E2A42", padding: "20px 22px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <span style={{ fontSize: 11, color: "#475569", background: "#1E293B", padding: "3px 8px", borderRadius: 6, border: "1px solid #2D3748" }}>{r.type}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${tagColors[r.tag]}`}
                      style={{ fontSize: 11, padding: "2px 8px", borderRadius: 100, fontWeight: 600 }}>
                      {r.tag}
                    </span>
                  </div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: "#E2E8F0", marginBottom: 6 }}>{r.title}</div>
                  <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
