import { useState, useEffect } from "react";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [transitioning, setTransitioning] = useState(false);
  const [dir, setDir] = useState("forward");

  const navigate = (target) => {
    const order = ["home", "faceScan", "medicalRequest", "addMember", "addMemberOther", "selectChannel", "uploadDoc", "payment"];
    setDir(order.indexOf(target) > order.indexOf(screen) ? "forward" : "back");
    setTransitioning(true);
    setTimeout(() => { setScreen(target); setTransitioning(false); }, 220);
  };

  return (
    <div style={{
      width: "100%", maxWidth: "390px", height: "100vh", margin: "0 auto",
      background: "#F7F8FA", position: "relative", overflow: "hidden",
      fontFamily: "'Noto Sans Thai', -apple-system, 'Helvetica Neue', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
      <div style={{
        height: "100%",
        transform: transitioning ? (dir === "forward" ? "translateX(-20px)" : "translateX(20px)") : "translateX(0)",
        opacity: transitioning ? 0 : 1, transition: "all 0.22s ease",
      }}>
        {screen === "home" && <HomeScreen onNavigate={navigate} />}
        {screen === "faceScan" && <FaceScanScreen onNavigate={navigate} />}
        {screen === "medicalRequest" && <MedicalRequestScreen onNavigate={navigate} />}
        {screen === "addMember" && <AddMemberScreen onNavigate={navigate} />}
        {screen === "addMemberOther" && <AddMemberOtherScreen onNavigate={navigate} />}
        {screen === "selectChannel" && <SelectChannelScreen onNavigate={navigate} />}
        {screen === "uploadDoc" && <UploadDocScreen onNavigate={navigate} />}
        {screen === "payment" && <PaymentScreen onNavigate={navigate} />}
      </div>
    </div>
  );
}

/* ─── STATUS BAR ─── */
function StatusBar({ light }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "8px 20px 4px", color: light ? "white" : "#1A1A1A", fontSize: "14px", fontWeight: 600,
    }}>
      <span>9:41</span>
      <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
        <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="7" width="3" height="5" rx="0.5" fill={light?"white":"#1A1A1A"}/><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" fill={light?"white":"#1A1A1A"}/><rect x="9" y="2" width="3" height="10" rx="0.5" fill={light?"white":"#1A1A1A"}/><rect x="13" y="0" width="3" height="12" rx="0.5" fill={light?"white":"#1A1A1A"}/></svg>
        <svg width="15" height="12" viewBox="0 0 15 12"><path d="M7.5 3.5C9.5 3.5 11.2 4.3 12.5 5.5L7.5 11.5L2.5 5.5C3.8 4.3 5.5 3.5 7.5 3.5Z" fill={light?"white":"#1A1A1A"}/><path d="M7.5 0.5C10.5 0.5 13.2 1.7 15 3.5L13.5 5C12 3.5 9.9 2.5 7.5 2.5C5.1 2.5 3 3.5 1.5 5L0 3.5C1.8 1.7 4.5 0.5 7.5 0.5Z" fill={light?"white":"#1A1A1A"} opacity="0.5"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0" y="1" width="21" height="10" rx="2.5" stroke={light?"white":"#1A1A1A"} strokeWidth="1" fill="none"/><rect x="21.5" y="4" width="2" height="4" rx="1" fill={light?"white":"#1A1A1A"} opacity="0.4"/><rect x="2" y="3" width="14" height="6" rx="1" fill={light?"white":"#1A1A1A"}/></svg>
      </div>
    </div>
  );
}

/* ─── SCREEN 1: HOME ─── */
function HomeScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#F2F4F7" }}>
      {/* ── GRADIENT HEADER + SHORTCUTS CARD ── */}
      <div style={{ position: "relative", paddingBottom: "80px" }}>
        {/* Blue gradient background */}
        <div style={{
          background: "linear-gradient(140deg, #1565C0 0%, #2E86DE 25%, #5DADE2 50%, #AED6F1 75%, #D6EAF8 95%, #EBF5FB 100%)",
          padding: "0 0 50px", position: "relative", overflow: "hidden",
          borderRadius: "0 0 20px 20px",
        }}>
          {/* Diagonal thin lines pattern */}
          <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} viewBox="0 0 390 200" preserveAspectRatio="xMidYMid slice">
            <line x1="80" y1="0" x2="390" y2="120" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
            <line x1="60" y1="0" x2="370" y2="120" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6"/>
            <line x1="100" y1="0" x2="410" y2="120" stroke="rgba(255,255,255,0.10)" strokeWidth="0.7"/>
            <line x1="40" y1="0" x2="350" y2="120" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"/>
            <line x1="120" y1="0" x2="430" y2="120" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6"/>
            <line x1="0" y1="10" x2="310" y2="130" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"/>
            <line x1="140" y1="0" x2="450" y2="120" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
            <line x1="20" y1="20" x2="330" y2="140" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5"/>
            <line x1="160" y1="0" x2="470" y2="120" stroke="rgba(255,255,255,0.04)" strokeWidth="0.4"/>
          </svg>

          <StatusBar light />

          {/* Greeting row */}
          <div style={{ padding: "6px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
            <span style={{ color: "white", fontSize: "16px", fontWeight: 500 }}>สวัสดี คุณจันทร์ฉาย</span>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" fill="#F5A623" stroke="#F5A623" strokeWidth="0.5"/>
                <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div style={{
                position: "absolute", top: "-4px", right: "-4px",
                width: "16px", height: "16px", borderRadius: "50%",
                background: "#FF3B30", border: "2px solid #2E86DE",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "white", fontSize: "8px", fontWeight: 700 }}>1</span>
              </div>
            </div>
          </div>

          {/* Hospital selector + fitpoint pills */}
          <div style={{ display: "flex", gap: "10px", padding: "12px 20px 0", alignItems: "center", position: "relative" }}>
            {/* Hospital pill */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "7px 12px 7px 14px",
              display: "flex", alignItems: "center", gap: "6px",
              fontSize: "13px", fontWeight: 700, color: "#1E6FD9",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}>
              รพ.พญาไท 2
              <svg width="16" height="16" viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="7" fill="#F5A623"/>
                <path d="M5 8l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Fitpoint pill */}
            <div style={{
              background: "rgba(255,255,255,0.2)", borderRadius: "20px", padding: "7px 14px",
              display: "flex", alignItems: "center", gap: "6px",
              fontSize: "13px", color: "white", fontWeight: 600,
              backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)",
              marginLeft: "auto",
            }}>
              999,999
              <span style={{ display: "flex", alignItems: "center", gap: "3px", fontSize: "10px", fontWeight: 500, opacity: 0.85 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1"/>
                  <path d="M5 7h4" stroke="white" strokeWidth="1" strokeLinecap="round"/>
                  <path d="M7 5v4" stroke="white" strokeWidth="1" strokeLinecap="round"/>
                </svg>
                fitpoint
              </span>
            </div>
          </div>
        </div>

        {/* ── SHORTCUTS CARD (overlapping the gradient) ── */}
        <div style={{
          position: "absolute", bottom: "0", left: "12px", right: "12px",
          background: "white", borderRadius: "18px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          padding: "16px 10px 12px",
          display: "flex", justifyContent: "space-around",
        }}>
          {[
            { label: "นัดหมาย\nแพทย์", key: "appt", hl: false },
            { label: "ประวัติ\nการเงิน", key: "finance", hl: false },
            { label: "Telecare", key: "telecare", hl: false },
            { label: "Medical\nrequest", key: "medical", hl: true },
            { label: "ครอบครัว", key: "family", hl: false },
          ].map((s, i) => (
            <div key={s.key} onClick={() => s.key === "medical" && onNavigate("faceScan")}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
                cursor: s.key === "medical" ? "pointer" : "default",
                opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
                transition: `all 0.35s ease ${i * 0.06}s`,
                width: "58px",
              }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: s.hl ? "#E3F0FC" : "#FFFFFF",
                border: s.hl ? "2px solid #9EC9F7" : "1.5px solid #E5E9EF",
                position: "relative",
                boxShadow: s.hl ? "0 2px 8px rgba(30,111,217,0.12)" : "none",
              }}>
                <ShortcutIcon type={s.key} />
                {s.badge && (
                  <div style={{
                    position: "absolute", top: "-2px", right: "-2px",
                    width: "16px", height: "16px", borderRadius: "50%",
                    background: "#FF3B30", border: "2px solid white",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ color: "white", fontSize: "9px", fontWeight: 700 }}>{s.badge}</span>
                  </div>
                )}
              </div>
              <span style={{
                fontSize: "10px", color: "#4A5568", textAlign: "center",
                lineHeight: "1.3", fontWeight: 400, whiteSpace: "pre-line",
              }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Popular packages header */}
        <div style={{ padding: "16px 18px 10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "3px", height: "16px", background: "#1E6FD9", borderRadius: "2px" }}/>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A1A" }}>แพ็กเกจยอดนิยม</span>
            </div>
            <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 500 }}>ดูเพิ่มเติม</span>
          </div>
        </div>

        {/* Package cards */}
        <div style={{ display: "flex", gap: "10px", padding: "4px 18px 16px", overflowX: "auto" }}>
          {[
            { title: "Lab ตรวจหาสาเหตุ\nภาวะ ผมร่วง สำหรับ...", price: "฿4,234", bg: "#F5C842" },
            { title: "โปรแกรมตรวจสุขภาพ\nสำหรับผู้ออกกำลังก...", price: "฿1,676", bg: "#36C5C0" },
            { title: "ตรวจสุขภาพ\nวัย [อายุ...", price: "฿1,700", bg: "#E8EFDD" },
          ].map((p, i) => (
            <div key={i} style={{
              minWidth: "145px", borderRadius: "12px", overflow: "hidden",
              background: "white", boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateX(0)" : "translateX(20px)",
              transition: `all 0.4s ease ${0.2 + i * 0.08}s`,
            }}>
              <div style={{ height: "95px", background: p.bg, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ width: "32px", height: "44px", borderRadius: "50% 50% 0 0", background: "rgba(255,255,255,0.3)" }}/>
                  <div style={{ width: "32px", height: "44px", borderRadius: "50% 50% 0 0", background: "rgba(255,255,255,0.2)" }}/>
                </div>
                <div style={{ position: "absolute", top: "6px", left: "6px", background: "rgba(255,255,255,0.6)", borderRadius: "4px", padding: "2px 6px", fontSize: "7px", color: "#1E6FD9", fontWeight: 600 }}>พญาไท</div>
              </div>
              <div style={{ padding: "8px 10px 10px" }}>
                <div style={{ fontSize: "11.5px", color: "#3A3F47", lineHeight: "1.45", height: "34px", overflow: "hidden", whiteSpace: "pre-line" }}>{p.title}</div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E6FD9", marginTop: "4px" }}>{p.price}</div>
              </div>
            </div>
          ))}
        </div>

        {/* FITS banner */}
        <div style={{ padding: "4px 18px 20px" }}>
          <div style={{
            borderRadius: "14px", overflow: "hidden",
            background: "linear-gradient(135deg, #005C6E 0%, #00899E 100%)",
            padding: "18px 22px", position: "relative",
            opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease 0.4s",
          }}>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "10px", fontWeight: 600, letterSpacing: "1.5px" }}>ALL YOU CAN</div>
            <div style={{ color: "white", fontSize: "30px", fontWeight: 800, letterSpacing: "3px" }}>FITS</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "8px", marginTop: "2px", letterSpacing: "0.5px" }}>FIND • IMPROVE • TAKE CARE • SUSTAIN</div>
            <div style={{ position: "absolute", bottom: "10px", right: "16px" }}>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "18px", fontWeight: 800, letterSpacing: "1px" }}>fitS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tabs */}
      <BottomTabs active="home" />
    </div>
  );
}

/* ─── SCREEN 2: FACE SCAN ─── */
function FaceScanScreen({ onNavigate }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);
    // Auto-start scanning after load animation
    const startDelay = setTimeout(() => {
      let p = 0;
      const iv = setInterval(() => {
        p += 1.5;
        setProgress(Math.min(p, 100));
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => {
            setDone(true);
            setTimeout(() => onNavigate("medicalRequest"), 1200);
          }, 300);
        }
      }, 50);
    }, 600);
    return () => clearTimeout(startDelay);
  }, []);

  const circ = 2 * Math.PI * 120;
  const offset = circ - (progress / 100) * circ;
  const scanning = progress > 0 && !done;

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: "100%",
      background: "linear-gradient(180deg, #EEF4FD 0%, #F8FBFF 30%, #EEF4FD 100%)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background circles */}
      <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0.06 }} viewBox="0 0 390 844">
        <circle cx="60" cy="200" r="180" stroke="#1E6FD9" strokeWidth="0.8" fill="none"/>
        <circle cx="330" cy="400" r="200" stroke="#1E6FD9" strokeWidth="0.6" fill="none"/>
        <circle cx="100" cy="700" r="150" stroke="#1E6FD9" strokeWidth="0.5" fill="none"/>
      </svg>
      {/* Cross decorations */}
      {[{t:90,r:40,s:14,o:0.2},{t:170,r:25,s:10,o:0.12},{t:550,l:30,s:16,o:0.18},{t:700,l:50,s:12,o:0.1},{t:620,r:60,s:8,o:0.15}].map((d,i) => (
        <svg key={i} style={{ position: "absolute", top: d.t, left: d.l, right: d.r, opacity: d.o }} width={d.s} height={d.s} viewBox="0 0 14 14">
          <path d="M7 2v10M2 7h10" stroke="#3A9BF5" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      ))}

      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 12px", opacity: loaded ? 1 : 0, transition: "opacity 0.3s ease" }}>
        <div onClick={() => onNavigate("home")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#1A1A1A", marginRight: "28px" }}>ยืนยันตัวตน</span>
      </div>

      {/* Description */}
      <div style={{
        padding: "0 30px", textAlign: "center",
        opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
        transition: "all 0.4s ease 0.1s",
      }}>
        <p style={{ fontSize: "14px", color: "#5B9BD5", lineHeight: "1.75", fontWeight: 400, margin: 0 }}>
          การลงทะเบียนยืนยันตัวตน ช่วยเพิ่ม<br/>
          ความปลอดภัยในการใช้งานของคุณ และเป็น<br/>
          ไปตามข้อกำหนดของโรงพยาบาลอินไวเกรส
        </p>
      </div>

      {/* Face scan circle */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 0 40px" }}>
        <div style={{
          position: "relative", width: "260px", height: "260px",
          opacity: loaded ? 1 : 0, transform: loaded ? "scale(1)" : "scale(0.92)",
          transition: "all 0.5s ease 0.2s",
        }}>
          {/* Static outer ring */}
          <svg width="260" height="260" style={{ position: "absolute", top: 0, left: 0 }}>
            <circle cx="130" cy="130" r="120" fill="none" stroke="#C5DCFA" strokeWidth="2.5"/>
          </svg>
          {/* Progress ring */}
          {progress > 0 && (
            <svg width="260" height="260" style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
              <circle cx="130" cy="130" r="120" fill="none"
                stroke={done ? "#4CD964" : "#1E6FD9"} strokeWidth="3.5" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 0.08s linear, stroke 0.3s ease" }}/>
            </svg>
          )}
          {/* Inner face area */}
          <div style={{
            position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
            width: "210px", height: "210px", borderRadius: "50%",
            background: done ? "radial-gradient(circle, #E8FAE8 0%, #F0FFF0 100%)" : "radial-gradient(circle, #DFE2E7 0%, #E8EAEF 50%, #EDEEF2 100%)",
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.04)",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.4s ease",
          }}>
            {done ? (
              <div style={{ animation: "popIn 0.35s ease" }}>
                <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="#4CD964" opacity="0.15"/><circle cx="28" cy="28" r="18" fill="#4CD964"/><path d="M20 28l5.5 5.5 10.5-10.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            ) : (
              /* Face silhouette — always visible during scan */
              <svg width="70" height="85" viewBox="0 0 70 85" style={{ opacity: scanning ? 0.3 : 0.15, transition: "opacity 0.3s ease" }}>
                <ellipse cx="35" cy="28" rx="16" ry="20" stroke="#5B6B80" strokeWidth="2" fill="none"/>
                <path d="M10 75c0-14 11-22 25-22s25 8 25 22" stroke="#5B6B80" strokeWidth="2" fill="none"/>
              </svg>
            )}
          </div>
          {/* Scan line */}
          {scanning && (
            <div style={{
              position: "absolute", left: "30px", right: "30px", height: "2px",
              background: "linear-gradient(90deg, transparent 0%, #1E6FD9 50%, transparent 100%)",
              animation: "scanLine 2.2s ease-in-out infinite", borderRadius: "1px",
            }}/>
          )}
        </div>

        {/* Status text */}
        <div style={{
          marginTop: "24px", textAlign: "center",
          color: done ? "#4CD964" : "#1E6FD9",
          fontSize: "15px", fontWeight: 600, transition: "color 0.3s ease",
        }}>
          {done ? "ยืนยันตัวตนสำเร็จ ✓" : scanning ? `กำลังสแกนใบหน้า... ${Math.round(progress)}%` : "กรุณาหันหน้าตรงมาที่กล้อง"}
        </div>
      </div>

      <style>{`
        @keyframes scanLine { 0%,100%{top:28%} 50%{top:62%} }
        @keyframes popIn { 0%{transform:scale(0)} 60%{transform:scale(1.12)} 100%{transform:scale(1)} }
      `}</style>
    </div>
  );
}

/* ─── SCREEN 3: MEDICAL REQUEST ─── */
function MedicalRequestScreen({ onNavigate }) {
  const [selected, setSelected] = useState("self");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const requests = [
    { name: "จำปี พี่จำปา", status: "รอการชำระเงิน", type: "pending", id: "#1234567890", vd: false },
    { name: "จำปา น้องจำปี", status: "View", type: "done", id: "#1234567890", vd: true },
    { name: "จำปา น้องจำปี", status: "View", type: "done", id: "#1234567890", vd: true },
    { name: "จำปา น้องจำปี", status: "View", type: "done", id: "#1234567890", vd: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#F7F8FA" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 14px", background: "white" }}>
        <div onClick={() => onNavigate("home")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ marginLeft: "8px", fontSize: "17px", fontWeight: 700, color: "#1A1A1A" }}>Medical Record  Request</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Selector */}
        <div style={{ padding: "16px 20px 20px", background: "white" }}>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#1A1A1A", marginBottom: "14px" }}>ยื่นคำร้องในฐานะใด</div>
          <div style={{ display: "flex", gap: "12px" }}>
            {[{ key: "self", label: "ตนเอง" }, { key: "other", label: "ผู้อื่น" }].map((opt, i) => (
              <div key={opt.key} onClick={() => { setSelected(opt.key); if (opt.key === "self") onNavigate("addMember"); if (opt.key === "other") onNavigate("addMemberOther"); }}
                style={{
                  flex: 1, padding: "16px", borderRadius: "12px", cursor: "pointer",
                  background: selected === opt.key ? "#8E9AAC" : "#D5D9DF",
                  color: "white", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  fontSize: "14px", fontWeight: 600, transition: "all 0.25s ease",
                  opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
                  transitionDelay: `${i * 0.08}s`,
                }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="8" cy="6" r="2.8" stroke="white" strokeWidth="1.4" fill="none"/><circle cx="14" cy="6" r="2" stroke="white" strokeWidth="1.2" fill="none"/><path d="M2 18c0-3.5 2.5-5.5 6-5.5s6 2 6 5.5" stroke="white" strokeWidth="1.4" fill="none"/><path d="M13 18c0-2.5 1.5-4 3-4s3 1.5 3 4" stroke="white" strokeWidth="1.2" fill="none"/></svg>
                {opt.label}
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: "8px" }}/>

        {/* Recent list */}
        <div style={{ background: "white" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px 12px" }}>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A1A" }}>รายการล่าสุด</span>
            <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 500 }}>See more</span>
          </div>

          <div style={{ padding: "0 20px 20px" }}>
            {requests.map((r, i) => (
              <div key={i} onClick={() => r.type === "pending" && onNavigate("payment")}
                style={{
                padding: "16px 0",
                borderBottom: i < requests.length - 1 ? "1px solid #F0F2F5" : "none",
                opacity: loaded ? 1 : 0, transform: loaded ? "translateX(0)" : "translateX(-15px)",
                transition: `all 0.35s ease ${0.15 + i * 0.06}s`,
                cursor: r.type === "pending" ? "pointer" : "default",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#1A1A1A" }}>{r.name}</span>
                  {r.vd && <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 400 }}>View Details</span>}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
                  <span style={{
                    padding: "4px 12px", borderRadius: "14px", fontSize: "12px", fontWeight: 500,
                    background: r.type === "pending" ? "#FFF3E0" : "#E6FAF2",
                    color: r.type === "pending" ? "#E8860C" : "#34C77B",
                  }}>{r.status}</span>
                  <span style={{ fontSize: "12px", color: "#A0A8B4" }}>เลขคำร้อง {r.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN 4: ADD MEMBER FORM ─── */
function AddMemberScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState({
    prefix: "Thai",
    firstName: "Eric",
    lastName: "Woo",
    hn: "1234567",
    idCard: "1311111111111",
    phone: "0890111111",
    reason: "พิจารณาประกัน",
  });
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const fields = [
    { key: "prefix", label: "คำนำหน้าชื่อ" },
    { key: "firstName", label: "ชื่อ" },
    { key: "lastName", label: "นามสกุล" },
    { key: "hn", label: "หมายเลข HN" },
    { key: "idCard", label: "เลขบัตรประชาชน" },
    { key: "phone", label: "เบอร์โทรศัพท์" },
    { key: "reason", label: "เหตุผลการขอ" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#FFFFFF" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 10px", background: "white" }}>
        <div onClick={() => onNavigate("medicalRequest")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#F5A623", marginRight: "28px" }}>ข้อมูลผู้ขอร้องขอ</span>
      </div>

      {/* Form content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 0 20px" }}>
        {/* Section header */}
        <div style={{
          padding: "12px 20px 6px", background: "#F7F8FA",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
        }}>
          <span style={{ fontSize: "13px", color: "#6B7280", fontWeight: 500 }}>ข้อมูลผู้ป่วย</span>
        </div>

        {/* Warning banner */}
        <div style={{
          margin: "12px 20px", padding: "10px 14px",
          background: "#FFF9EE", borderLeft: "3px solid #F5A623", borderRadius: "6px",
          opacity: loaded ? 1 : 0, transform: loaded ? "translateX(0)" : "translateX(-10px)",
          transition: "all 0.35s ease 0.1s",
        }}>
          <span style={{ fontSize: "13px", color: "#E8860C", fontWeight: 500 }}>กรุณากรอกข้อมูลให้ถูกต้อง</span>
        </div>

        {/* Form fields */}
        <div style={{ padding: "0 20px" }}>
          {fields.map((f, i) => (
            <div key={f.key} style={{
              marginBottom: "16px",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
              transition: `all 0.3s ease ${0.1 + i * 0.04}s`,
            }}>
              <label style={{ display: "block", fontSize: "13px", color: "#4A5568", fontWeight: 500, marginBottom: "6px" }}>
                {f.label}
              </label>
              <input
                type="text"
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                style={{
                  width: "100%", padding: "13px 14px", fontSize: "15px", fontWeight: 400,
                  color: "#1A1A1A", background: "#FFFFFF",
                  border: "1px solid #E0E3E8", borderRadius: "10px",
                  outline: "none", boxSizing: "border-box",
                  transition: "border-color 0.2s ease",
                  fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
                }}
                onFocus={(e) => e.target.style.borderColor = "#1E6FD9"}
                onBlur={(e) => e.target.style.borderColor = "#E0E3E8"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <div style={{
        padding: "12px 20px 28px", background: "white",
        borderTop: "1px solid #F0F2F5",
      }}>
        <button onClick={() => onNavigate("selectChannel")} style={{
          width: "100%", padding: "15px", borderRadius: "12px", border: "none",
          background: "linear-gradient(135deg, #F5A623 0%, #E8930C 100%)",
          color: "white", fontSize: "16px", fontWeight: 700, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
          fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
        }}>
          ถัดไป
        </button>
      </div>
    </div>
  );
}

/* ─── SCREEN 4B: ADD MEMBER (ผู้อื่น) ─── */
function AddMemberOtherScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  const [formProxy, setFormProxy] = useState({
    prefix: "Thai", firstName: "Eric", lastName: "Woo",
    relation: "มารดา", phone: "0890111111",
  });
  const [formPatient, setFormPatient] = useState({
    prefix: "Thai", firstName: "Eric", lastName: "Woo",
    hn: "1234567", idCard: "1311111111111", phone: "0890111111", reason: "พิจารณาประกัน",
  });
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const proxyFields = [
    { key: "prefix", label: "คำนำหน้าชื่อ" },
    { key: "firstName", label: "ชื่อ" },
    { key: "lastName", label: "นามสกุล" },
    { key: "relation", label: "ความสัมพันธ์" },
    { key: "phone", label: "เบอร์โทรศัพท์" },
  ];
  const patientFields = [
    { key: "prefix", label: "คำนำหน้าชื่อ" },
    { key: "firstName", label: "ชื่อ" },
    { key: "lastName", label: "นามสกุล" },
    { key: "hn", label: "หมายเลข HN" },
    { key: "idCard", label: "เลขบัตรประชาชน" },
    { key: "phone", label: "เบอร์โทรศัพท์" },
    { key: "reason", label: "เหตุผลการขอ" },
  ];

  const inputStyle = {
    width: "100%", padding: "13px 14px", fontSize: "15px", fontWeight: 400,
    color: "#1A1A1A", background: "#FFFFFF",
    border: "1px solid #E0E3E8", borderRadius: "10px",
    outline: "none", boxSizing: "border-box",
    transition: "border-color 0.2s ease",
    fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#FFFFFF" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 10px", background: "white" }}>
        <div onClick={() => onNavigate("medicalRequest")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#F5A623", marginRight: "28px" }}>ข้อมูลผู้ขอร้องขอ</span>
      </div>

      {/* Scrollable form */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 0 20px" }}>

        {/* ── Section 1: ข้อมูลผู้แทน ── */}
        <div style={{
          padding: "12px 20px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#1E6FD9", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 600 }}>ข้อมูลผู้แทน</span>
        </div>

        <div style={{ padding: "12px 20px 0" }}>
          {proxyFields.map((f, i) => (
            <div key={`p-${f.key}`} style={{
              marginBottom: "14px",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
              transition: `all 0.3s ease ${0.05 + i * 0.03}s`,
            }}>
              <label style={{ display: "block", fontSize: "13px", color: "#4A5568", fontWeight: 500, marginBottom: "6px" }}>{f.label}</label>
              <input type="text" value={formProxy[f.key]}
                onChange={(e) => setFormProxy({ ...formProxy, [f.key]: e.target.value })}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "#1E6FD9"}
                onBlur={(e) => e.target.style.borderColor = "#E0E3E8"}
              />
            </div>
          ))}
        </div>

        {/* ── Section 2: ข้อมูลผู้ป่วย ── */}
        <div style={{
          padding: "12px 20px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
          marginTop: "4px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#F5A623", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#F5A623", fontWeight: 600 }}>ข้อมูลผู้ป่วย</span>
        </div>

        <div style={{ padding: "12px 20px 0" }}>
          {patientFields.map((f, i) => (
            <div key={`pt-${f.key}`} style={{
              marginBottom: "14px",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
              transition: `all 0.3s ease ${0.25 + i * 0.03}s`,
            }}>
              <label style={{ display: "block", fontSize: "13px", color: "#4A5568", fontWeight: 500, marginBottom: "6px" }}>{f.label}</label>
              <input type="text" value={formPatient[f.key]}
                onChange={(e) => setFormPatient({ ...formPatient, [f.key]: e.target.value })}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "#1E6FD9"}
                onBlur={(e) => e.target.style.borderColor = "#E0E3E8"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <div style={{ padding: "12px 20px 28px", background: "white", borderTop: "1px solid #F0F2F5" }}>
        <button onClick={() => onNavigate("selectChannel")} style={{
          width: "100%", padding: "15px", borderRadius: "12px", border: "none",
          background: "linear-gradient(135deg, #F5A623 0%, #E8930C 100%)",
          color: "white", fontSize: "16px", fontWeight: 700, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
          fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
        }}>
          ถัดไป
        </button>
      </div>
    </div>
  );
}

/* ─── SCREEN 5: SELECT CHANNEL ─── */
function SelectChannelScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  const [primary, setPrimary] = useState("self");
  const [extras, setExtras] = useState({ hospital: false, delegate: false, home: false, email: false });
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const toggleExtra = (key) => setExtras({ ...extras, [key]: !extras[key] });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#FFFFFF" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 10px", background: "white" }}>
        <div onClick={() => onNavigate("addMember")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#F5A623", marginRight: "28px" }}>เลือกช่องทางรับเอกสาร</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Section 1: Primary channel */}
        <div style={{
          padding: "12px 20px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#1E6FD9", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 600 }}>เลือกช่องทางรับเอกสาร</span>
        </div>

        {/* Radio: มารับด้วยตนเอง */}
        <div style={{ padding: "0 20px" }}>
          <div onClick={() => setPrimary("self")}
            style={{
              display: "flex", alignItems: "center", gap: "14px",
              padding: "16px 0", borderBottom: "1px solid #F0F2F5", cursor: "pointer",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateX(0)" : "translateX(-10px)",
              transition: "all 0.3s ease 0.1s",
            }}>
            <div style={{
              width: "22px", height: "22px", borderRadius: "50%",
              border: primary === "self" ? "2px solid #1E6FD9" : "2px solid #C8CDD5",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "border-color 0.2s ease",
            }}>
              {primary === "self" && <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#1E6FD9" }}/>}
            </div>
            <span style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 400 }}>ดูใน application</span>
          </div>
        </div>

        {/* Section 2: Extra channels */}
        <div style={{
          padding: "12px 20px", marginTop: "8px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#1E6FD9", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 600 }}>ต้องการรับซึ่งทางอื่นเพิ่มเติมหรือไม่?</span>
        </div>

        <div style={{ padding: "0 20px" }}>
          {[
            { key: "hospital", label: "รับเอกสารตัวจริงที่โรงพยาบาล" },
            { key: "delegate", label: "มอบอำนาจผู้อื่นมารับแทน" },
            { key: "home", label: "จัดส่งที่บ้าน" },
            { key: "email", label: "จัดส่งทาง Email" },
          ].map((opt, i) => (
            <div key={opt.key} onClick={() => toggleExtra(opt.key)}
              style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "16px 0", borderBottom: "1px solid #F0F2F5", cursor: "pointer",
                opacity: loaded ? 1 : 0, transform: loaded ? "translateX(0)" : "translateX(-10px)",
                transition: `all 0.3s ease ${0.15 + i * 0.05}s`,
              }}>
              <div style={{
                width: "22px", height: "22px", borderRadius: "5px",
                border: extras[opt.key] ? "2px solid #1E6FD9" : "2px solid #C8CDD5",
                background: extras[opt.key] ? "#1E6FD9" : "white",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s ease",
              }}>
                {extras[opt.key] && (
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                )}
              </div>
              <span style={{ fontSize: "15px", color: "#1A1A1A", fontWeight: 400 }}>{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <div style={{ padding: "12px 20px 28px", background: "white", borderTop: "1px solid #F0F2F5" }}>
        <button onClick={() => onNavigate("uploadDoc")} style={{
          width: "100%", padding: "15px", borderRadius: "12px", border: "none",
          background: "linear-gradient(135deg, #F5A623 0%, #E8930C 100%)",
          color: "white", fontSize: "16px", fontWeight: 700, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
          fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
        }}>
          ถัดไป
        </button>
      </div>
    </div>
  );
}

/* ─── SCREEN 6: UPLOAD DOCUMENT ─── */
function UploadDocScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  const [files, setFiles] = useState([]);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const handleUpload = () => {
    // Simulate adding a file
    setFiles([...files, { name: `document_${files.length + 1}.pdf`, size: "2.4 MB" }]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#FFFFFF" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 10px", background: "white" }}>
        <div onClick={() => onNavigate("selectChannel")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#F5A623", marginRight: "28px" }}>Upload Document</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Section header */}
        <div style={{
          padding: "12px 20px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#1E6FD9", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 600 }}>แนบไฟล์เอกสาร</span>
        </div>

        {/* Upload button area */}
        <div style={{ padding: "12px 20px" }}>
          <div onClick={handleUpload}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "13px 16px", borderRadius: "24px",
              border: "1.5px solid #D5D9DF", cursor: "pointer",
              background: "#FFFFFF",
              transition: "all 0.2s ease",
              opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(8px)",
              transitionDelay: "0.1s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#1E6FD9"; e.currentTarget.style.background = "#F8FBFF"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#D5D9DF"; e.currentTarget.style.background = "#FFFFFF"; }}
          >
            {/* Upload icon */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 12V3" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M5.5 6.5L9 3l3.5 3.5" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12v2.5a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5V12" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: "13px", color: "#6B7280", fontWeight: 400 }}>
              upload เอกสารที่เกี่ยวข้อง (PDF,JPG ไม่เกิน 10MB)
            </span>
          </div>
        </div>

        {/* Uploaded files list */}
        {files.length > 0 && (
          <div style={{ padding: "0 20px" }}>
            {files.map((f, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "12px 14px", marginBottom: "8px",
                background: "#F0F6FE", borderRadius: "10px",
                border: "1px solid #D6E8FB",
                animation: "fadeSlideIn 0.3s ease",
              }}>
                {/* File icon */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="1" width="14" height="18" rx="2" stroke="#1E6FD9" strokeWidth="1.4" fill="none"/>
                  <path d="M7 6h6M7 9h6M7 12h4" stroke="#1E6FD9" strokeWidth="1" strokeLinecap="round"/>
                </svg>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 500 }}>{f.name}</div>
                  <div style={{ fontSize: "11px", color: "#A0A8B4" }}>{f.size}</div>
                </div>
                {/* Remove button */}
                <div onClick={(e) => { e.stopPropagation(); setFiles(files.filter((_, idx) => idx !== i)); }}
                  style={{ cursor: "pointer", padding: "4px" }}>
                  <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="#A0A8B4" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit button */}
      <div style={{ padding: "12px 20px 28px", background: "white", borderTop: "1px solid #F0F2F5" }}>
        <button onClick={() => onNavigate("medicalRequest")} style={{
          width: "100%", padding: "15px", borderRadius: "12px", border: "none",
          background: "linear-gradient(135deg, #F5A623 0%, #E8930C 100%)",
          color: "white", fontSize: "16px", fontWeight: 700, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
          fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
        }}>
          ถัดไป
        </button>
      </div>

      <style>{`
        @keyframes fadeSlideIn { 0% { opacity:0; transform:translateY(-8px); } 100% { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}

/* ─── SCREEN 7: PAYMENT ─── */
function PaymentScreen({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);
  const [slipUploaded, setSlipUploaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#FFFFFF" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "6px 16px 10px", background: "white" }}>
        <div onClick={() => onNavigate("medicalRequest")} style={{ cursor: "pointer", padding: "6px" }}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 17l-6-6 6-6" stroke="#1E6FD9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ flex: 1, textAlign: "center", fontSize: "17px", fontWeight: 700, color: "#F5A623", marginRight: "28px" }}>ชำระเงิน</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* QR section label */}
        <div style={{
          padding: "10px 20px",
          background: "#F7F8FA", borderTop: "1px solid #EAEDF1", borderBottom: "1px solid #EAEDF1",
        }}>
          <span style={{ fontSize: "13px", color: "#4A5568", fontWeight: 500 }}>สแกน QR Code เพื่อชำระค่าบริการ</span>
        </div>

        {/* QR Code card */}
        <div style={{
          margin: "16px 20px", padding: "24px 20px 20px",
          background: "#FAFBFC", borderRadius: "14px",
          border: "1px solid #EAEDF1",
          display: "flex", flexDirection: "column", alignItems: "center",
          opacity: loaded ? 1 : 0, transform: loaded ? "scale(1)" : "scale(0.95)",
          transition: "all 0.4s ease 0.1s",
        }}>
          {/* QR Code placeholder */}
          <div style={{
            width: "180px", height: "180px", background: "white",
            borderRadius: "10px", border: "1px solid #E0E3E8",
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden",
          }}>
            {/* Generate QR-like pattern */}
            <svg width="160" height="160" viewBox="0 0 160 160">
              {/* Corner squares */}
              <rect x="5" y="5" width="35" height="35" rx="3" stroke="#1A1A1A" strokeWidth="3" fill="none"/>
              <rect x="12" y="12" width="21" height="21" rx="1" fill="#1A1A1A"/>
              <rect x="120" y="5" width="35" height="35" rx="3" stroke="#1A1A1A" strokeWidth="3" fill="none"/>
              <rect x="127" y="12" width="21" height="21" rx="1" fill="#1A1A1A"/>
              <rect x="5" y="120" width="35" height="35" rx="3" stroke="#1A1A1A" strokeWidth="3" fill="none"/>
              <rect x="12" y="127" width="21" height="21" rx="1" fill="#1A1A1A"/>
              {/* Data blocks */}
              {[
                [50,10],[60,10],[70,10],[85,10],[95,10],[105,10],
                [50,20],[70,20],[85,20],[105,20],
                [50,30],[60,30],[70,30],[85,30],[95,30],[105,30],
                [10,50],[20,50],[30,50],[50,50],[60,50],[80,50],[100,50],[110,50],[130,50],[140,50],
                [10,60],[30,60],[50,60],[70,60],[90,60],[110,60],[130,60],
                [10,70],[20,70],[30,70],[60,70],[80,70],[100,70],[120,70],[140,70],
                [50,85],[70,85],[90,85],[110,85],[130,85],[140,85],
                [50,95],[60,95],[80,95],[100,95],[120,95],[140,95],
                [50,105],[70,105],[90,105],[100,105],[130,105],[140,105],
                [50,120],[60,120],[80,120],[100,120],[110,120],
                [50,130],[70,130],[90,130],[120,130],[140,130],
                [50,140],[60,140],[70,140],[100,140],[110,140],[130,140],[140,140],
              ].map(([x,y], i) => (
                <rect key={i} x={x} y={y} width="8" height="8" fill="#1A1A1A"/>
              ))}
            </svg>
            {/* Center logo */}
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "36px", height: "36px", borderRadius: "8px",
              background: "#1E6FD9", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}>
              <span style={{ color: "white", fontSize: "16px", fontWeight: 800 }}>支</span>
            </div>
          </div>

          {/* Hospital name + amount */}
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <div style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 500 }}>บจก. โรงพยาบาลพญาไท 2</div>
            <div style={{ fontSize: "16px", color: "#1A1A1A", fontWeight: 700, marginTop: "4px" }}>จำนวน: 300.00 บาท</div>
          </div>
        </div>

        {/* Upload e-slip section */}
        <div style={{
          padding: "12px 20px",
          borderBottom: "1px solid #EAEDF1", borderTop: "1px solid #EAEDF1",
          background: "#F7F8FA",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <div style={{ width: "3px", height: "14px", background: "#1E6FD9", borderRadius: "2px" }}/>
          <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 600 }}>แนบไฟล์เอกสารการชำระเงิน</span>
        </div>

        <div style={{ padding: "12px 20px" }}>
          <div onClick={() => setSlipUploaded(true)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "13px 16px", borderRadius: "24px",
              border: slipUploaded ? "1.5px solid #1E6FD9" : "1.5px solid #D5D9DF",
              cursor: "pointer",
              background: slipUploaded ? "#F0F6FE" : "#FFFFFF",
              transition: "all 0.2s ease",
            }}>
            {slipUploaded ? (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="7" fill="#4CD964"/>
                  <path d="M5.5 9l2 2 5-5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontSize: "13px", color: "#1E6FD9", fontWeight: 500 }}>e-slip อัปโหลดแล้ว</span>
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 12V3" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round"/>
                  <path d="M5.5 6.5L9 3l3.5 3.5" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12v2.5a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5V12" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
                <span style={{ fontSize: "13px", color: "#6B7280", fontWeight: 400 }}>กรุณา upload e-slip</span>
              </>
            )}
          </div>
        </div>

        {/* Info note */}
        <div style={{
          padding: "16px 24px", margin: "8px 20px 20px",
          textAlign: "center",
        }}>
          <span style={{ fontSize: "12px", color: "#F5A623", lineHeight: "1.7", fontWeight: 400 }}>
            กรุณาบันทึก QR Code นี้ เพื่อชำระเงินที่แอปธนาคาร
            <br/>ของคุณ และกลับมาตรวจสอบสถานะการชำระเงินอีกครั้ง
          </span>
        </div>
      </div>

      {/* Submit button */}
      <div style={{ padding: "12px 20px 28px", background: "white", borderTop: "1px solid #F0F2F5" }}>
        <button onClick={() => onNavigate("medicalRequest")} style={{
          width: "100%", padding: "15px", borderRadius: "12px", border: "none",
          background: "linear-gradient(135deg, #F5A623 0%, #E8930C 100%)",
          color: "white", fontSize: "16px", fontWeight: 700, cursor: "pointer",
          boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
          fontFamily: "'Noto Sans Thai', -apple-system, sans-serif",
        }}>
          บันทึก QR Code
        </button>
      </div>
    </div>
  );
}

/* ─── BOTTOM TABS ─── */
function BottomTabs({ active }) {
  return (
    <div style={{
      background: "white", display: "flex", justifyContent: "space-around",
      padding: "8px 4px 22px", borderTop: "1px solid #EAEDF1",
    }}>
      {[
        { label: "หน้าหลัก", icon: "home", active: true },
        { label: "ข้อมูลสุขภาพ", icon: "health", active: false },
        { label: "นัดหมาย", icon: "appt", active: false },
        { label: "สะสมเหรียญ", icon: "coin", active: false },
        { label: "บัญชีของฉัน", icon: "user", active: false },
      ].map(t => (
        <div key={t.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
          <TabIcon type={t.icon} active={t.active} />
          <span style={{ fontSize: "9.5px", color: t.active ? "#1E6FD9" : "#A0A8B4", fontWeight: t.active ? 600 : 400 }}>{t.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── SHORTCUT ICONS ─── */
function ShortcutIcon({ type }) {
  const c = "#1E6FD9";
  const icons = {
    appt: <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="3" y="5" width="20" height="17" rx="2.5" stroke={c} strokeWidth="1.5" fill="none"/><path d="M3 9.5h20" stroke={c} strokeWidth="1.3"/><path d="M8 3v3.5M18 3v3.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><rect x="7" y="12" width="3" height="2.5" rx="0.5" fill={c} opacity="0.2"/><rect x="12" y="12" width="3" height="2.5" rx="0.5" fill={c} opacity="0.2"/><rect x="7" y="16.5" width="3" height="2.5" rx="0.5" fill={c} opacity="0.2"/></svg>,
    finance: <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="2" y="5" width="22" height="16" rx="2.5" stroke={c} strokeWidth="1.5" fill="none"/><path d="M2 9.5h22" stroke={c} strokeWidth="1.3"/><rect x="5" y="13" width="6" height="4" rx="1" stroke={c} strokeWidth="1.2" fill="none"/><circle cx="20" cy="15" r="2" stroke={c} strokeWidth="1" fill="none"/></svg>,
    telecare: <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="4" y="3" width="18" height="14" rx="2.5" stroke={c} strokeWidth="1.5" fill="none"/><circle cx="13" cy="10" r="3" stroke={c} strokeWidth="1.3" fill="none"/><path d="M8 23l5-5 5 5" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    medical: <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="5" y="2" width="16" height="22" rx="2.5" stroke={c} strokeWidth="1.5" fill="none"/><path d="M9 7h8M9 10.5h8M9 14h4" stroke={c} strokeWidth="1.2" strokeLinecap="round"/><circle cx="17" cy="17" r="3" stroke={c} strokeWidth="1.2" fill="none"/><path d="M19.2 19.2l2.3 2.3" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    family: <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><circle cx="9" cy="7" r="3" stroke={c} strokeWidth="1.4" fill="none"/><circle cx="18.5" cy="7" r="2.5" stroke={c} strokeWidth="1.4" fill="none"/><path d="M3 21c0-4 2.5-6 6-6s6 2 6 6" stroke={c} strokeWidth="1.4" fill="none"/><path d="M15 21c0-3 1.5-4.5 3.5-4.5s3.5 1.5 3.5 4.5" stroke={c} strokeWidth="1.4" fill="none"/></svg>,
  };
  return icons[type] || null;
}

/* ─── TAB ICONS ─── */
function TabIcon({ type, active }) {
  const c = active ? "#1E6FD9" : "#A0A8B4";
  const f = active ? "#E8F1FD" : "none";
  const icons = {
    home: <svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 8.5L11 2l8 6.5V19a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 013 19V8.5z" stroke={c} strokeWidth="1.5" fill={f}/><path d="M8 20.5v-6h6v6" stroke={c} strokeWidth="1.5"/></svg>,
    health: <svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 19s-7-4.5-7-9.5C4 5.5 6.5 3 11 6c4.5-3 7-.5 7 3.5 0 5-7 9.5-7 9.5z" stroke={c} strokeWidth="1.5" fill={f}/></svg>,
    appt: <svg width="22" height="22" viewBox="0 0 22 22"><rect x="3" y="4" width="16" height="14" rx="2" stroke={c} strokeWidth="1.5" fill={f}/><path d="M3 8h16" stroke={c} strokeWidth="1.3"/><path d="M7 2v3M15 2v3" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
    coin: <svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="8" stroke={c} strokeWidth="1.5" fill={f}/><path d="M11 6v10M8 8.5h6M8 13.5h6" stroke={c} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    user: <svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="8" r="3.5" stroke={c} strokeWidth="1.5" fill={f}/><path d="M4 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  };
  return icons[type] || null;
}
