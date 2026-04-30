import { useState } from "react";

// ── DATA ──
const SERVICES = [
  { icon: "📋", title: { en: "Medical Records Review & Hospital Matching", cn: "病历评估与医院匹配" },
    items: {
      en: ["Review your existing medical records and diagnostic reports", "Match you with the most suitable specialist at a top-tier Chinese hospital", "Arrange remote video consultation with your doctor before travel", "Provide a clear treatment plan with estimated timeline and costs"],
      cn: ["评估您的病历和诊断报告", "为您匹配中国顶级医院最合适的专家", "出发前安排与医生的远程视频会诊", "提供包含时间和费用预估的清晰治疗方案"]
    }
  },
  { icon: "✈️", title: { en: "Travel & Visa Coordination", cn: "签证与行程协调" },
    items: {
      en: ["Obtain hospital invitation letter for medical visa", "Flight and hotel recommendations near your hospital", "Day-by-day itinerary for your entire medical trip", "Companion travel arrangements if needed"],
      cn: ["获取医院邀请函办理医疗签证", "推荐医院附近的航班和酒店", "整个医疗行程的每日安排", "如需陪同人员一并安排"]
    }
  },
  { icon: "🏥", title: { en: "In-Hospital Concierge", cn: "院内全程管家" },
    items: {
      en: ["Airport pickup and hospital registration on arrival", "Bilingual medical translation during all consultations and procedures", "Daily progress updates to your family back home", "Payment and billing assistance at the hospital"],
      cn: ["接机及到院后的挂号办理", "所有门诊和手术期间的双语医学翻译", "每日向您在家的家人汇报进展", "医院缴费和账单协助"]
    }
  },
  { icon: "📦", title: { en: "Post-Treatment & Follow-up", cn: "治疗后与随访服务" },
    items: {
      en: ["Complete bilingual medical records package for your local doctor", "Assistance with international insurance claims if applicable", "Remote follow-up coordination with your China specialist", "Ongoing support for any questions after you return home"],
      cn: ["完整的双语病历包，方便您本地医生阅读", "协助国际保险理赔（如适用）", "与中国专家的远程随访协调", "回国后任何问题的持续支持"]
    }
  },
];

const FOCUS_AREAS = [
  { icon: "♥", area: { en: "Cardiology & Heart Surgery", cn: "心脏与心血管外科" },
    scenarios: { en: "Waiting months for a stent or bypass surgery? Facing high out-of-pocket costs even after insurance?", cn: "支架或搭桥手术排队数月？即使用了保险，自付费用仍然很高？" },
    edge: { en: "China's top cardiac centers perform thousands of interventions per year. National bulk procurement has made device costs a fraction of international prices. You could be seen, treated, and recovering — all within the time you'd still be waiting for a first appointment elsewhere.", cn: "中国顶级心脏中心年手术量数千台。国家集中采购使器械成本大幅降低。在其他地方您可能还在等第一次门诊的时间内，这里已经完成了诊断、治疗和康复。" }
  },
  { icon: "◎", area: { en: "Cancer Treatment & Second Opinions", cn: "肿瘤治疗与第二诊疗意见" },
    scenarios: { en: "Diagnosed with cancer and want a second opinion? Looking for CAR-T, immunotherapy, or access to drugs not yet available locally?", cn: "确诊癌症想要第二诊疗意见？寻找CAR-T、免疫疗法或本地尚未上市的药物？" },
    edge: { en: "China is the world's second-largest CAR-T market. The Boao Lecheng Special Zone offers access to 500+ globally approved drugs before they're available in mainland China. For certain cancers (liver, gastric, nasopharyngeal), Chinese hospitals have among the highest case volumes globally.", cn: "中国是全球第二大CAR-T市场。博鳌乐城先行区可使用500+全球已批准但中国大陆尚未上市的药物。在肝癌、胃癌、鼻咽癌等病种上，中国医院的病例量位居全球前列。" }
  },
  { icon: "✚", area: { en: "Comprehensive Health Checkup", cn: "全面健康体检" },
    scenarios: { en: "Want a thorough executive health screening without the long wait and high price tag?", cn: "想做一次全面的高端体检，但不想排长队、也不想花太多钱？" },
    edge: { en: "Full-body screenings at China's top hospitals are completed in 1–2 days with same-week results. The screening includes advanced imaging and specialist consultations that would take weeks to schedule separately in most countries.", cn: "中国顶级医院的全身体检1-2天内完成，同周出结果。体检包含高级影像和专家会诊，在大多数国家需要数周才能分别预约完成。" }
  },
  { icon: "⊕", area: { en: "Orthopedics & Rehabilitation", cn: "骨科与康复" },
    scenarios: { en: "Need a knee or hip replacement but the cost feels prohibitive? Want access to integrated post-surgery rehabilitation?", cn: "需要膝关节或髋关节置换但费用难以承受？希望术后获得一体化康复服务？" },
    edge: { en: "Joint replacement surgery in China is performed at high volume with modern implants. Uniquely, Chinese hospitals can integrate Traditional Chinese Medicine rehabilitation — acupuncture, herbal therapy, and physiotherapy — into post-surgical recovery, an approach unavailable as standard care elsewhere.", cn: "中国的关节置换手术量大、使用现代植入物。独特之处在于，中国医院可以将中医康复——针灸、中药、理疗——融入术后恢复，这种一体化方案在其他地方无法作为标准服务获得。" }
  },
  { icon: "◇", area: { en: "Dental Implants & Cosmetic", cn: "牙科种植与美容" },
    scenarios: { en: "Need dental implants or cosmetic dental work but put off by the cost? Tired of waiting weeks for a single procedure?", cn: "需要种植牙或牙齿美容但被价格吓退？厌倦了为一个手术等上几周？" },
    edge: { en: "Dental implant procedures in China use the same premium international brands (Straumann, Nobel Biocare) at a fraction of the price. A full implant-to-crown procedure can be completed in as little as one week, compared to multiple visits over months elsewhere.", cn: "中国的种植牙手术使用同样的国际一线品牌（士卓曼、诺贝尔），价格仅为其他国家的一小部分。从种植到装冠最快一周完成，而在其他地方往往需要数月多次就诊。" }
  },
  { icon: "♀", area: { en: "Fertility & IVF", cn: "生育与试管婴儿" },
    scenarios: { en: "Exploring IVF options but facing long waitlists or prohibitive costs? Looking for a program with high success rates?", cn: "想做试管婴儿但排队太长或费用太高？寻找成功率高的方案？" },
    edge: { en: "China's top reproductive medicine centers handle some of the highest IVF case volumes in the world, with competitive success rates. A standard IVF cycle can be completed in 2–4 weeks with significantly lower costs than the US, Australia, or Singapore.", cn: "中国顶级生殖医学中心的试管婴儿手术量位居全球前列，成功率有竞争力。一个标准IVF周期可在2-4周内完成，费用远低于美国、澳洲或新加坡。" }
  },
];

const ADVANTAGES = [
  { icon: "⚡", t: { en: "Speed & Efficiency", cn: "速度与效率" },
    d: { en: "MRI in 2 days, not 16 weeks. Specialist consultation next day. Surgery scheduled within 1–2 weeks. What takes months elsewhere takes days in China.", cn: "MRI 2天出结果，而非16周。专家门诊次日可见。手术1-2周内安排。其他地方需要数月的流程，在中国只需数天。" }
  },
  { icon: "💰", t: { en: "Significant Cost Savings", cn: "显著费用节省" },
    d: { en: "China's national bulk procurement and healthcare structure mean major procedures cost a fraction of what you'd pay in Singapore, the US, or Europe — without compromising quality.", cn: "中国的国家集中采购和医疗体系结构，使重大手术费用仅为新加坡、美国或欧洲的一小部分——且不以牺牲质量为代价。" }
  },
  { icon: "🧬", t: { en: "Cutting-Edge Treatments", cn: "前沿治疗技术" },
    d: { en: "Access CAR-T cell therapy, proton/heavy-ion radiation, and 500+ internationally approved drugs at the Boao Lecheng Special Zone — options that may not be available where you are.", cn: "可获得CAR-T细胞疗法、质子/重离子放疗，以及博鳌乐城先行区的500+国际已批准药物——这些选择在您所在地可能无法获得。" }
  },
  { icon: "🏥", t: { en: "World-Leading Surgical Volume", cn: "全球领先的手术量" },
    d: { en: "China's top hospitals perform more procedures per year than most countries' entire systems. Higher volume means more experienced surgeons and refined protocols.", cn: "中国顶级医院的年手术量超过大多数国家的整个医疗系统。更高的手术量意味着更有经验的外科医生和更成熟的方案。" }
  },
  { icon: "🌿", t: { en: "Integrative East-West Recovery", cn: "中西医结合康复" },
    d: { en: "Only in China can you combine world-class surgical care with structured Traditional Chinese Medicine rehabilitation — acupuncture, herbal medicine, and physiotherapy as part of your recovery plan.", cn: "只有在中国，您才能将世界一流的手术治疗与系统化的中医康复相结合——针灸、中药、理疗作为恢复方案的一部分。" }
  },
  { icon: "🛡️", t: { en: "Preserve Your Local Healthcare Reserves", cn: "保留您的本地医疗储备" },
    d: { en: "For Singapore residents: by seeking treatment in China, your MediSave stays in CPF earning 4% interest, your MediShield Life claim limits remain untouched, and your insurance premiums won't increase from a large claim.", cn: "新加坡居民：赴华就医意味着您的MediSave留在CPF继续赚取4%利息，MediShield Life理赔额度不被消耗，保险保费不会因大额理赔而上涨。" }
  },
];

const STEPS = [
  { num: "01", title: { en: "Free Consultation", cn: "免费咨询" }, time: "Day 0",
    desc: { en: "Send us your medical records or describe your condition. Within 24 hours, a bilingual care manager responds with a feasibility assessment.", cn: "发送您的病历或描述病情。24小时内，双语管家回复可行性评估。" }
  },
  { num: "02", title: { en: "Hospital Matching", cn: "医院匹配" }, time: "Day 3–7",
    desc: { en: "We match you with a named specialist at a top-tier Chinese hospital. Optional: remote video consultation before you fly.", cn: "为您匹配中国顶级医院的指定专家。可选：出发前远程视频会诊。" }
  },
  { num: "03", title: { en: "Travel & Visa", cn: "签证行程" }, time: "Day 7–14",
    desc: { en: "We handle visa invitation letters, flight guidance, hotel near the hospital, and a day-by-day itinerary.", cn: "我们负责签证邀请函、航班建议、医院附近酒店和每日行程。" }
  },
  { num: "04", title: { en: "Treatment in China", cn: "中国就医" }, time: "In China",
    desc: { en: "Airport pickup, hospital registration, in-room medical translation, payment assistance — your care manager is with you every step.", cn: "接机、挂号、全程医学翻译、缴费协助——管家全程陪伴。" }
  },
  { num: "05", title: { en: "Return & Follow-up", cn: "回国随访" }, time: "After",
    desc: { en: "Bilingual medical records package, insurance claim assistance, and remote follow-up with your China specialist.", cn: "双语病历包、保险理赔协助、与中国专家远程随访。" }
  },
];

const HOSPITALS = [
  { name: "Zhongshan Hospital", cn: "复旦大学附属中山医院", city: "Shanghai", specialty: "Cardiology #1 in China", beds: "2,000+", tags: ["Heart Surgery", "Cardiology", "Vascular"] },
  { name: "Fudan Cancer Center", cn: "复旦大学附属肿瘤医院", city: "Shanghai", specialty: "Oncology Top 3", beds: "1,800+", tags: ["CAR-T", "Proton Therapy", "Oncology"] },
  { name: "Ruijin Hospital", cn: "上海交通大学附属瑞金医院", city: "Shanghai", specialty: "Hematology & Endocrinology", beds: "2,000+", tags: ["Hematology", "Diabetes", "CAR-T"] },
  { name: "Boao Lecheng", cn: "博鳌乐城国际医疗旅游先行区", city: "Hainan", specialty: "Access to 500+ global drugs", beds: "Multi-facility", tags: ["New Drugs", "Clinical Trials", "Oncology"] },
];

// ── COMPONENT ──
function App() {
  const [lang, setLang] = useState("en");
  const [formSent, setFormSent] = useState(false);
  const [expandedArea, setExpandedArea] = useState(null);
  const en = lang === "en";
  const t = (obj) => en ? obj.en : obj.cn;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Noto Sans SC', sans-serif", color: "#1a2332", background: "#fafaf7" }}>

      {/* ─── NAV ─── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(250,250,247,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ display: "flex", alignItems: "baseline", gap: 4, textDecoration: "none", cursor: "pointer" }}>
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#0c4a3e", letterSpacing: "-0.5px" }}>Nova</span>
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#b8860b" }}>link</span>
            <span style={{ fontSize: 10, color: "#8a8a7a", marginLeft: 8 }}>by Navalink Pte. Ltd.</span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 14 }}>
            {[
              { id: "why", en: "Why China", cn: "为什么选中国" },
              { id: "focus", en: "Focus Areas", cn: "重点领域" },
              { id: "services", en: "Services", cn: "服务" },
              { id: "hospitals", en: "Hospitals", cn: "医院" },
              { id: "process", en: "Process", cn: "流程" },
            ].map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} style={{ color: "#4a5568", textDecoration: "none", cursor: "pointer" }}>
                {en ? link.en : link.cn}
              </a>
            ))}
            <button onClick={() => setLang(en ? "zh" : "en")} style={{ background: "none", border: "1px solid #d1d1c7", borderRadius: 6, padding: "4px 10px", fontSize: 12, cursor: "pointer", color: "#4a5568" }}>{en ? "中文" : "EN"}</button>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} style={{ background: "#0c4a3e", color: "#fff", padding: "8px 18px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>{en ? "Get Started" : "立即咨询"}</a>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-block", background: "#e8f5e9", color: "#2e7d32", fontSize: 12, fontWeight: 500, padding: "4px 14px", borderRadius: 20, marginBottom: 20 }}>
            {en ? "🇨🇳 Cross-Border Medical Concierge Services (Singapore to China)" : "🇨🇳 跨境医疗礼宾服务（新加坡去中国）"}
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, lineHeight: 1.2, color: "#0c4a3e", margin: "0 0 20px" }}>
            {en
              ? <>Enjoy priority access to China's leading medical services, with end-to-end support from a Singapore-based company.</>
              : <>享受中国顶级快捷医疗服务，<br />新加坡本地公司全程护航。</>}
          </h1>
          <p style={{ fontSize: 16, color: "#5a6577", lineHeight: 1.75, margin: "0 0 28px", maxWidth: 500 }}>
            {en
              ? "Save 60–80% on major surgery. Keep your MediSave intact. Get treated at China's top hospitals with a bilingual care manager by your side — from first call to follow-up."
              : "重大手术费用节省60-80%。MediSave余额完整保留。中国顶级三甲医院就医，双语管家全程陪伴——从首次咨询到术后随访。"}
          </p>
          <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
            <a href="#contact" style={{ background: "#0c4a3e", color: "#fff", padding: "14px 28px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              {en ? "Free Case Review →" : "免费病例评估 →"}
            </a>
            <a href="https://wa.me/6586532884" style={{ background: "#fff", color: "#0c4a3e", padding: "14px 28px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500, border: "1px solid #0c4a3e" }}>
              WhatsApp
            </a>
          </div>
          <div style={{ display: "flex", gap: 32, fontSize: 13, color: "#7a8599" }}>
            <div><span style={{ fontSize: 22, fontWeight: 700, color: "#0c4a3e", display: "block" }}>24h</span>{en ? "Response time" : "响应时间"}</div>
            <div><span style={{ fontSize: 22, fontWeight: 700, color: "#0c4a3e", display: "block" }}>30+</span>{en ? "Top hospitals" : "顶级医院"}</div>
            <div><span style={{ fontSize: 22, fontWeight: 700, color: "#0c4a3e", display: "block" }}>100%</span>{en ? "Bilingual support" : "双语支持"}</div>
          </div>
        </div>

        {/* Hero card — efficiency focused, not price */}
        <div style={{ position: "relative" }}>
          <div style={{ background: "linear-gradient(135deg, #e8f0e4 0%, #d4e4d0 100%)", borderRadius: 20, padding: 36 }}>
            <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: "#8a8a7a", marginBottom: 10 }}>{en ? "THE EFFICIENCY ADVANTAGE" : "效率优势"}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ background: "#fff5f5", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#9b2c2c", marginBottom: 6 }}>{en ? "🇸🇬 Typical Singapore timeline" : "🇸🇬 新加坡典型时间线"}</div>
                  <div style={{ fontSize: 13, color: "#9b2c2c", lineHeight: 1.8 }}>
                    {en ? <>GP referral: 2–4 weeks<br />Specialist consult: 4–8 weeks<br />MRI/CT scan: 4–16 weeks<br />Surgery date: 4–8 weeks<br /><span style={{ fontWeight: 700, fontSize: 16 }}>Total: 3–8 months</span></> : <>GP转介：2-4周<br />专家门诊：4-8周<br />MRI/CT：4-16周<br />手术排期：4-8周<br /><span style={{ fontWeight: 700, fontSize: 16 }}>总计：3-8个月</span></>}
                  </div>
                </div>
                <div style={{ background: "#f0faf4", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#276749", marginBottom: 6 }}>{en ? "🇨🇳 Via Novalink" : "🇨🇳 通过Novalink"}</div>
                  <div style={{ fontSize: 13, color: "#276749", lineHeight: 1.8 }}>
                    {en ? <>Remote consultation: 3–7 days<br />Travel arranged: 7–14 days<br />Imaging on arrival: 1–2 days<br />Surgery: within 1 week<br /><span style={{ fontWeight: 700, fontSize: 16 }}>Total: 2–4 weeks</span></> : <>远程会诊：3-7天<br />行程安排：7-14天<br />到院影像检查：1-2天<br />手术：1周内<br /><span style={{ fontWeight: 700, fontSize: 16 }}>总计：2-4周</span></>}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 14, padding: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, color: "#0c4a3e", fontWeight: 500 }}>{en ? "Time saved" : "节省时间"}</div>
                  <div style={{ fontSize: 11, color: "#8a8a7a" }}>{en ? "Get treated while others are still waiting" : "别人还在排队时，您已经完成治疗"}</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0c4a3e" }}>4–6 {en ? "months" : "个月"} → 3 {en ? "weeks" : "周"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ─── */}
      <section style={{ background: "#0c4a3e", padding: "28px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center", color: "#c8e6c9" }}>
          {[
            [en ? "Singapore Registered" : "新加坡注册", "Navalink Pte. Ltd. · UEN 202330873M"],
            [en ? "Hospital Direct-Sign" : "医院直签合作", en ? "Official referral agreements with top hospitals" : "与顶级医院签署正式转诊协议"],
            [en ? "No Hidden Fees" : "无隐藏费用", en ? "Hospital bills paid directly by you" : "医院费用由您直接支付"],
            [en ? "Data Protected" : "数据安全", en ? "PDPA (Singapore) compliant" : "符合新加坡PDPA法规"],
          ].map(([title, desc], i) => (
            <div key={i}>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#fff", marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 11, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── WHY CHINA ─── */}
      <section id="why" style={{ scrollMarginTop: 80, maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0c4a3e", margin: "0 0 12px" }}>
            {en ? "Why patients are choosing China" : "为什么越来越多患者选择中国"}
          </h2>
          <p style={{ color: "#7a8599", fontSize: 15, maxWidth: 580, margin: "0 auto" }}>
            {en ? "It's not just about cost. It's about speed, access, and options you can't get elsewhere." : "不仅仅是费用。更是速度、可及性，以及其他地方无法获得的选择。"}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {ADVANTAGES.map((a, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #eee" }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{a.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#0c4a3e", marginBottom: 8 }}>{t(a.t)}</div>
              <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.65 }}>{t(a.d)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FOCUS AREAS (problem-first framing) ─── */}
      <section id="focus" style={{ scrollMarginTop: 80, background: "#f0f4ee", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0c4a3e", margin: "0 0 12px" }}>
              {en ? "Conditions where China excels" : "中国具有突出优势的领域"}
            </h2>
            <p style={{ color: "#7a8599", fontSize: 15, maxWidth: 580, margin: "0 auto" }}>
              {en ? "We focus on areas where Chinese hospitals offer a genuine advantage — in expertise, technology, or access." : "我们聚焦于中国医院在专业技术、前沿科技或可及性上具有真正优势的领域。"}
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {FOCUS_AREAS.map((f, i) => (
              <div key={i}
                style={{ background: "#fff", borderRadius: 14, padding: 24, border: expandedArea === i ? "2px solid #0c4a3e" : "1px solid #e8e8e0", cursor: "pointer", transition: "all 0.2s" }}
                onClick={() => setExpandedArea(expandedArea === i ? null : i)}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 22 }}>{f.icon}</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#0c4a3e", flex: 1 }}>{t(f.area)}</span>
                  <span style={{ fontSize: 16, color: "#8a8a7a", transform: expandedArea === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0 }}>▾</span>
                </div>
                <div style={{ fontSize: 14, color: "#5a6577", lineHeight: 1.7, fontStyle: "italic", marginBottom: expandedArea === i ? 16 : 0 }}>
                  {t(f.scenarios)}
                </div>
                {expandedArea === i && (
                  <div style={{ fontSize: 14, color: "#1a2332", lineHeight: 1.7, paddingTop: 16, borderTop: "1px solid #e8e8e0" }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#0c4a3e", marginBottom: 6 }}>{en ? "CHINA'S EDGE" : "中国优势"}</div>
                    {t(f.edge)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ scrollMarginTop: 80, maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0c4a3e", margin: "0 0 12px" }}>
            {en ? "What we do for you" : "我们为您做什么"}
          </h2>
          <p style={{ color: "#7a8599", fontSize: 15, maxWidth: 560, margin: "0 auto" }}>
            {en ? "One bilingual care manager handles everything. No handoffs, no surprises." : "一位双语管家全程负责。零交接，零意外。"}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {SERVICES.map((s, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid #eee" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#0c4a3e", marginBottom: 14 }}>{t(s.title)}</div>
              <ul style={{ margin: 0, padding: "0 0 0 18px", listStyleType: "none" }}>
                {t(s.items).map((item, j) => (
                  <li key={j} style={{ fontSize: 13, color: "#5a6577", lineHeight: 1.7, marginBottom: 6, position: "relative", paddingLeft: 14 }}>
                    <span style={{ position: "absolute", left: 0, color: "#0c4a3e" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Catch-all CTA */}
        <div style={{ textAlign: "center", marginTop: 36, padding: "24px 0", borderTop: "1px solid #eee" }}>
          <div style={{ fontSize: 15, color: "#5a6577" }}>
            {en ? "Not sure where your case fits?" : "不确定您的情况属于哪类？"}
            {" "}
            <a href="#contact" style={{ color: "#0c4a3e", fontWeight: 600, textDecoration: "underline" }}>
              {en ? "Just describe your situation → we'll route it." : "直接描述您的情况 → 我们来帮您判断。"}
            </a>
          </div>
        </div>
      </section>

      {/* ─── HOSPITALS ─── */}
      <section id="hospitals" style={{ scrollMarginTop: 80, background: "#f0f4ee", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0c4a3e", margin: "0 0 12px" }}>
              {en ? "Partner hospitals" : "合作医院"}
            </h2>
            <p style={{ color: "#7a8599", fontSize: 15 }}>{en ? "We match you with the right specialist — before you travel." : "出发前，为您匹配最合适的专家。"}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {HOSPITALS.map((h, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600, color: "#0c4a3e" }}>{h.name}</div>
                    <div style={{ fontSize: 13, color: "#8a8a7a" }}>{h.cn}</div>
                  </div>
                  <span style={{ background: "#e8f5e9", color: "#2e7d32", fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20 }}>Grade 3A</span>
                </div>
                <div style={{ fontSize: 13, color: "#5a6577", margin: "10px 0" }}>{h.specialty} · {h.city} · {h.beds} beds</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {h.tags.map((tag, j) => (
                    <span key={j} style={{ background: "#f0f4ee", color: "#3d5a3d", fontSize: 11, padding: "3px 10px", borderRadius: 12 }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section id="process" style={{ scrollMarginTop: 80, background: "#0c4a3e", padding: "80px 24px", color: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, margin: "0 0 12px" }}>
              {en ? "How it works" : "服务流程"}
            </h2>
            <p style={{ color: "#a7d7c5", fontSize: 15 }}>{en ? "One bilingual care manager handles everything. No handoffs." : "一位双语管家全程负责。零交接。"}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 24, paddingBottom: 40 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#b8860b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, flexShrink: 0 }}>{s.num}</div>
                  {i < STEPS.length - 1 && <div style={{ width: 2, flex: 1, background: "rgba(255,255,255,0.15)", marginTop: 8 }} />}
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#a7d7c5", marginBottom: 4 }}>{s.time}</div>
                  <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{t(s.title)}</div>
                  <div style={{ fontSize: 14, color: "#c8e6c9", lineHeight: 1.65 }}>{t(s.desc)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BRIDGE ─── */}
      <section style={{ background: "#f0f4ee", padding: "48px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#0c4a3e", margin: "0 0 12px" }}>
            {en ? "Ready to get started?" : "准备好了吗？"}
          </h3>
          <p style={{ fontSize: 15, color: "#5a6577", margin: "0 0 24px", lineHeight: 1.6 }}>
            {en ? "Contact us today and we'll come back within 24 hours with a free feasibility brief." : "立即联系我们，24小时内返回免费可行性评估报告。"}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <a href="#contact" style={{ background: "#0c4a3e", color: "#fff", padding: "14px 32px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              {en ? "Contact Us Today →" : "立即联系 →"}
            </a>
            <a href="https://wa.me/6586532884" style={{ background: "#fff", color: "#0c4a3e", padding: "14px 32px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500, border: "1px solid #0c4a3e" }}>
              {en ? "Chat with a Manager" : "WhatsApp咨询"}
            </a>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" style={{ scrollMarginTop: 80, maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        {/* Headline */}
        <div style={{ textAlign: "center", marginBottom: 12 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0c4a3e", margin: "0 0 8px" }}>
            {en ? "Within 24 hours, you'll receive a real package — not just a reply." : "24小时内，您将收到一份完整的评估报告——不只是一条回复。"}
          </h2>
          <p style={{ color: "#7a8599", fontSize: 15 }}>{en ? "No payment. No commitment. If your condition isn't a good fit, we'll say so on day one." : "无需付费，无需承诺。如果您的情况不适合赴华就医，我们第一天就会如实告知。"}</p>
        </div>

        {/* 4-step timeline */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, margin: "32px 0 48px", position: "relative" }}>
          {[
            { step: en ? "STEP 1" : "第1步", label: en ? "You send your medical details" : "您发送病历资料", color: "#e8f5e9" },
            { step: en ? "WITHIN 24H" : "24小时内", label: en ? "Care manager replies with assessment" : "管家回复评估报告", color: "#d4e4d0" },
            { step: en ? "WITHIN 3 DAYS" : "3天内", label: en ? "Written feasibility brief" : "书面可行性报告", color: "#c0d8b8" },
            { step: en ? "WHEN READY" : "确认后", label: en ? "Treatment plan + dates locked in" : "治疗方案+日期锁定", color: "#0c4a3e" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center", position: "relative" }}>
              {i < 3 && <div style={{ position: "absolute", top: 18, left: "50%", width: "100%", height: 2, background: "#d1d1c7", zIndex: 0 }} />}
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: s.color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: i === 3 ? "#fff" : "#0c4a3e", position: "relative", zIndex: 1, border: "3px solid #fafaf7" }}>{i + 1}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#0c4a3e", marginTop: 8 }}>{s.step}</div>
              <div style={{ fontSize: 12, color: "#5a6577", marginTop: 4, lineHeight: 1.5, padding: "0 8px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          {/* Left: what you'll receive */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0c4a3e", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>{en ? "Your care manager will send" : "您的管家将发送"}</div>
            <div style={{ fontSize: 14, color: "#5a6577", lineHeight: 2.2 }}>
              {[
                en ? "A written assessment on whether China is the right path for your condition" : "关于赴华就医是否适合您病情的书面评估",
                en ? "2–3 specific hospital and specialist recommendations matched to your case" : "2-3家针对您病情匹配的医院和专家推荐",
                en ? "An indicative cost range and realistic treatment timeline" : "费用预估范围和切实的治疗时间表",
                en ? "A list of records we'd need to take the next step" : "进入下一步所需的资料清单",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: "#0c4a3e", flexShrink: 0, marginTop: 2 }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, padding: 20, background: "#f0f4ee", borderRadius: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0c4a3e", marginBottom: 10 }}>{en ? "Our promise" : "我们的承诺"}</div>
              <div style={{ fontSize: 13, color: "#3d5a3d", lineHeight: 1.8 }}>
                {[
                  en ? "24-hour reply, any time zone" : "24小时回复，不限时区",
                  en ? "No charge until you confirm a doctor" : "确认医生前不收费",
                  en ? "Hospital bills paid directly by you — we never handle your money" : "医院费用由您直接支付——我们不经手您的资金",
                  en ? "Personal care manager throughout" : "全程专属管家服务",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 4 }}>
                    <span style={{ color: "#b8860b", flexShrink: 0 }}>●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div style={{ background: "#fff", borderRadius: 16, padding: 32, border: "1px solid #e8e8e0", boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
            {formSent ? (
              <div style={{ padding: "20px 0" }}>
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#e8f5e9", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 12 }}>✓</div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: "#0c4a3e", marginBottom: 6 }}>{en ? "Got it. Thank you." : "已收到，谢谢。"}</div>
                  <div style={{ fontSize: 14, color: "#7a8599" }}>{en ? "A bilingual care manager will reply within 24 hours." : "双语管家将在24小时内回复您。"}</div>
                  <div style={{ fontSize: 13, color: "#5a6577", marginTop: 4 }}>{en ? "Want to talk sooner?" : "需要更快联系？"} <a href="https://wa.me/6586532884" style={{ color: "#0c4a3e", fontWeight: 500 }}>WhatsApp →</a></div>
                </div>
                <div style={{ background: "#f8f8f4", borderRadius: 12, padding: 20, borderLeft: "3px solid #b8860b" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#0c4a3e", marginBottom: 6 }}>{en ? "While you wait" : "等待期间"}</div>
                  <div style={{ fontSize: 13, color: "#5a6577", lineHeight: 1.7 }}>
                    {en ? "Your care manager is reviewing your case. In the meantime, feel free to prepare any medical records, imaging reports, or previous diagnoses — these help us give you the most accurate assessment." : "您的管家正在评估您的情况。等待期间，您可以准备好病历、影像报告或既往诊断资料——这些有助于我们给出最准确的评估。"}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 18, fontWeight: 600, color: "#0c4a3e", marginBottom: 4 }}>{en ? "Get my free case review" : "获取免费病例评估"}</div>
                <div style={{ fontSize: 13, color: "#8a8a7a", marginBottom: 20 }}>{en ? "Takes 2 minutes. We'll come back within 24 hours." : "填写只需2分钟。我们将在24小时内回复。"}</div>
                {[
                  { label: en ? "Your name" : "您的姓名", type: "text" },
                  { label: en ? "Country" : "所在国家", type: "text" },
                  { label: "Email", type: "email" },
                  { label: "WhatsApp / WeChat", type: "text" },
                ].map((f, i) => (
                  <div key={i} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 13, color: "#5a6577", display: "block", marginBottom: 5 }}>{f.label}</label>
                    <input type={f.type} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #d1d1c7", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, color: "#5a6577", display: "block", marginBottom: 5 }}>{en ? "What can we help with?" : "您需要什么帮助？"}</label>
                  <select style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #d1d1c7", fontSize: 14, background: "#fff" }}>
                    <option>{en ? "Choose one\u2026" : "请选择\u2026"}</option>
                    {[
                      { en: "Heart / cardiovascular", cn: "心脏/心血管" },
                      { en: "Cancer / second opinion", cn: "癌症/第二诊疗意见" },
                      { en: "Complex / multi-specialty case", cn: "复杂/多学科病例" },
                      { en: "Orthopedic / joint surgery", cn: "骨科/关节手术" },
                      { en: "Comprehensive health checkup", cn: "全面健康体检" },
                      { en: "Dental", cn: "牙科" },
                      { en: "Fertility / IVF", cn: "生育/试管婴儿" },
                      { en: "TCM / rehabilitation", cn: "中医/康复" },
                      { en: "Visa & travel only", cn: "仅签证和行程" },
                      { en: "Other / not sure", cn: "其他/不确定" },
                    ].map((o, j) => <option key={j}>{en ? o.en : o.cn}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, color: "#5a6577", display: "block", marginBottom: 5 }}>{en ? "Tell us about your medical need" : "描述您的医疗需求"}</label>
                  <textarea rows={3} placeholder={en ? "Diagnosis, symptoms, what you're looking for\u2026" : "诊断、症状、您的需求\u2026"} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #d1d1c7", fontSize: 14, resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <button onClick={() => setFormSent(true)} style={{ width: "100%", background: "#0c4a3e", color: "#fff", padding: "14px", borderRadius: 10, border: "none", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>
                  {en ? "Submit →" : "提交 →"}
                </button>
                <div style={{ fontSize: 11, color: "#8a8a7a", marginTop: 10, textAlign: "center" }}>
                  {en ? "By submitting you agree we may contact you about your inquiry. We never share your information." : "提交即表示您同意我们就您的咨询与您联系。我们绝不分享您的信息。"}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#0c4a3e", padding: "48px 24px 32px", color: "#a7d7c5" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 16 }}>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#fff" }}>Nova</span>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#b8860b" }}>link</span>
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.7 }}>
                {en ? "A medical concierge service by" : "医疗协调服务，运营主体："}<br />
                <span style={{ color: "#fff", fontWeight: 500 }}>Navalink Pte. Ltd.</span><br />
                UEN: 202330873M<br />
                Woods Square, Singapore<br />
                {en ? "Verifiable on " : "可在"}<a href="https://www.bizfile.gov.sg" style={{ color: "#b8860b" }}>bizfile.gov.sg</a>{en ? "" : "查验"}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#fff", marginBottom: 12 }}>{en ? "Focus Areas" : "重点领域"}</div>
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                {en ? "Cardiovascular" : "心血管科"}<br />
                {en ? "Oncology" : "肿瘤科"}<br />
                {en ? "Health checkup" : "健康体检"}<br />
                {en ? "Orthopedics" : "骨科"}<br />
                {en ? "Dental" : "牙科"}<br />
                {en ? "Fertility / IVF" : "生育/试管"}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#fff", marginBottom: 12 }}>{en ? "Contact" : "联系"}</div>
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                <a href="mailto:general@novalink.tech" style={{ color: "#a7d7c5" }}>general@novalink.tech</a><br />
                <a href="https://wa.me/6586532884" style={{ color: "#a7d7c5" }}>WhatsApp +65 8653 2884</a><br />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#fff", marginBottom: 12 }}>{en ? "Promise" : "承诺"}</div>
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                {en ? "24-hour reply, any time zone" : "24小时回复，不限时区"}<br />
                {en ? "No charge until you confirm" : "确认前不收费"}<br />
                {en ? "Personal care manager throughout" : "全程专属管家服务"}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b9b8a" }}>
            <span>© 2026 LinkMed Assist by Navalink Pte. Ltd. All rights reserved.</span>
            <span style={{ display: "flex", gap: 12 }}>
              <span>{en ? "Privacy" : "隐私"}</span>
              <span>·</span>
              <span>{en ? "Terms" : "条款"}</span>
              <span>·</span>
              <span>{en ? "Medical Disclaimer" : "医疗免责"}</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
