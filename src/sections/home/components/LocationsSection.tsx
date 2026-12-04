import "@/styles/pages/home.css";

// Custom filled pictograms, styled to match the original journey artwork.
const JourneyIcon = ({ kind }: { kind: string }) => {
  const ink = '#51351f';
  const cream = '#fff5df';
  const bronze = '#956237';
  const clipboard = (checked = false, medical = false) => (
    <>
      <rect x="14" y="11" width="31" height="45" rx="3" fill={cream} stroke={ink} />
      <path d="M23 12V8h3a4 4 0 0 1 8 0h3v4z" fill={cream} stroke={ink} />
      {medical ? <><path d="M25 21h9v6h6v9h-6v6h-9v-6h-6v-9h6z" fill={bronze} stroke="none"/><path d="M21 48h17"/></> : <>
        { [23, 33, 43].map(y => <g key={y}><path d={`M19 ${y}l3 3 5-6`} fill="none"/><path d={`M30 ${y}h9`}/></g>) }
      </>}
      {checked && <><circle cx="47" cy="43" r="13" fill={bronze} stroke={cream} strokeWidth="2.5"/><path d="m40 43 5 5 9-11" stroke={cream} strokeWidth="4" fill="none"/></>}
    </>
  );
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="kl-filled-icon">
      {kind === 'chat' && <>
        <path d="M6 12h31a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H23l-10 9v-9H6a4 4 0 0 1-4-4V17a5 5 0 0 1 4-5z" fill={bronze}/>
        <path d="M12 23h19" stroke={cream} strokeWidth="3"/>
        <path d="M29 27h26a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5h-3v7l-10-7H29a5 5 0 0 1-5-5V32a5 5 0 0 1 5-5z" fill={bronze} stroke={cream} strokeWidth="2"/>
        <path d="M33 39h7m6 0h6" stroke={cream} strokeWidth="3"/>
      </>}
      {kind === 'video' && <>
        <path d="m47 23 13-6v32l-13-8z" fill={cream}/><rect x="5" y="8" width="43" height="43" rx="4" fill={cream}/><rect x="10" y="13" width="33" height="32" rx="2" fill={bronze}/>
        <circle cx="26.5" cy="24" r="8" fill={cream} stroke="none"/><path d="M14 40v-2a12.5 12.5 0 0 1 25 0v2z" fill={cream} stroke="none"/>
        <path d="M22 51h10v5h9v5H13v-5h9z" fill={cream}/>
      </>}
      {kind === 'medical' && clipboard(false,true)}
      {kind === 'plan' && clipboard()}
      {kind === 'cost' && <>
        <rect x="12" y="7" width="39" height="50" rx="4" fill={cream}/><rect x="18" y="13" width="27" height="12" rx="2" fill={bronze}/><path d="M23 19h17" stroke={cream}/>
        {[32,41,50].map(y=><g key={y}>{[21,31,41].map(x=><rect key={x} x={x-3} y={y-3} width="6" height="6" rx="1" fill={bronze} stroke="none"/>)}</g>)}
      </>}
      {kind === 'plane' && <path d="M59 12c-3-5-9-4-15-1L33 19 8 11 4 15l18 14-10 9-8-1-3 4 13 9 6 10 4-3 1-11 12-9 7 22 5-4-1-29 8-7c4-3 5-5 3-7z" fill={cream} strokeWidth="1.5"/>}
      {kind === 'assessment' && <>
        <rect x="7" y="10" width="50" height="45" rx="5" fill={cream}/><rect x="12" y="15" width="40" height="30" rx="2" fill={bronze}/><path d="M16 31h8l4-10 7 19 4-9h9" stroke={cream} strokeWidth="2.5"/><path d="M24 50h16"/>
      </>}
      {kind === 'confirm' && clipboard(true)}
      {kind === 'treatment' && <>
        <path d="M12 9v19a13 13 0 0 0 26 0V9h-6v18a7 7 0 0 1-14 0V9z" fill={cream}/><rect x="9" y="5" width="12" height="8" rx="3" fill={bronze}/><rect x="29" y="5" width="12" height="8" rx="3" fill={bronze}/><path d="M25 41v5a12 12 0 0 0 24 0v-9" stroke={ink} strokeWidth="7"/><path d="M25 41v5a12 12 0 0 0 24 0v-9" stroke={cream} strokeWidth="4"/><circle cx="49" cy="30" r="9" fill={cream}/><circle cx="49" cy="30" r="5" fill={bronze}/>
      </>}
      {kind === 'review' && <>
        <rect x="10" y="10" width="34" height="46" rx="3" fill={cream}/><path d="M20 11V7h4a4 4 0 0 1 8 0h4v4z" fill={cream}/><path d="M17 22h20M17 29h20M17 36h15M17 43h12"/><circle cx="46" cy="43" r="13" fill={bronze} stroke={cream} strokeWidth="2.5"/><path d="m39 43 5 5 9-11" stroke={cream} strokeWidth="4"/>
      </>}
    </svg>
  );
};


const steps = [
  { title: 'Initial Enquiry', description: 'WhatsApp / Website / Referral', icon: 'chat' },
  { title: 'Pre-Consultation (Video Call)', description: 'One-to-one doctor interaction', icon: 'video' },
  { title: 'Medical Eligibility Check', description: 'Suitability assessment', icon: 'medical' },
  { title: 'Preliminary Treatment Plan', description: 'Recommended procedures', icon: 'plan' },
  { title: 'Cost Estimation', description: 'Transparent price range', icon: 'cost' },
  { title: 'Travel to India', description: 'Optional airport pickup', icon: 'plane' },
  { title: 'In-Clinic Medical Assessment', description: 'Body Composition Analysis (BCA)', icon: 'assessment' },
  { title: 'Final Treatment Plan & Confirmation', description: 'Protocol fine-tuning', icon: 'confirm' },
  { title: 'Treatment Sessions Begin', description: 'Doctor-supervised sessions', icon: 'treatment' },
  { title: 'Progress Review Before Departure', description: 'Results assessment', icon: 'review' },
];

const journeyStyles = `
.kl-process, .kl-process * { box-sizing: border-box; }
.kl-process { background: #fdf4eb; color: #432d1c; padding: clamp(40px,5vw,80px) 0; }
.kl-process .kl-process-inner { max-width: 1480px; margin: 0 auto; padding: 0 clamp(16px,3vw,44px); }
.kl-process .kl-process-heading { text-align: center; margin: 0 auto 42px; max-width: 1000px; }
.kl-process .kl-process-heading h2 { font-family: inherit; font-size: clamp(28px,3.2vw,46px); font-weight: 600; line-height: 1.2; color: #432d1c; margin: 0 0 20px; }
.kl-process .kl-process-heading p { font-size: clamp(16px,1.65vw,23px); line-height: 1.6; margin: 0; color: #594333; }
.kl-process .kl-process-subheading { text-align: center; font-family: inherit; font-size: clamp(21px,2.2vw,30px); font-weight: 600; color: #432d1c; margin: 0 0 30px; }
.kl-process .kl-process-list { position: relative; display: grid; grid-template-columns: repeat(21,minmax(0,1fr)); grid-template-rows: minmax(180px,auto) 12px auto; margin: 0; padding: 0 14px 0 0; list-style: none; }
.kl-process .kl-process-list::before { content: ''; position: absolute; grid-row: 2; left: 0; right: 12px; top: 0; height: 12px; background: linear-gradient(90deg,#704c2e,#bc8847 48%,#704c2e); border-radius: 3px; }
.kl-process .kl-process-list::after { content: ''; position: absolute; grid-row: 2; top: -8px; right: 0; border-left: 22px solid #704c2e; border-top: 14px solid transparent; border-bottom: 14px solid transparent; }
.kl-process .kl-process-step { min-width: 0; position: relative; padding: 0 5px; text-align: center; display: flex; flex-direction: column; }
.kl-process .kl-process-top { grid-row: 1; justify-content: flex-end; padding-bottom: 25px; }
.kl-process .kl-process-bottom { grid-row: 3; padding-top: 38px; }
.kl-process .kl-process-top::after, .kl-process .kl-process-bottom::before { content: ''; position: absolute; left: 50%; width: 2px; background: #a47747; transform: translateX(-50%); }
.kl-process .kl-process-top::after { height: 15px; bottom: 0; }
.kl-process .kl-process-bottom::before { height: 26px; top: 0; }
.kl-process .kl-process-bottom::after { content: ''; position: absolute; top: 22px; left: 50%; transform: translateX(-50%); width: 10px; height: 10px; border-radius: 50%; background: #a47747; }
.kl-process .kl-process-card { display: flex; flex-direction: column; flex: 1; border-radius: 10px; overflow: hidden; }
.kl-process .kl-process-top .kl-process-card { justify-content: flex-end; }
.kl-process .kl-process-icon { display: flex; align-items: center; justify-content: center; color: #80562f; padding: 8px; }
.kl-process .kl-process-icon svg { width: 48px; height: 48px; flex-shrink: 0; filter: drop-shadow(0 1px 1px rgba(67,45,28,.20)); }
.kl-process .kl-process-top .kl-process-icon { order: 2; }
.kl-process .kl-process-copy { padding: 8px 6px; display: flex; flex-direction: column; gap: 10px; }
.kl-process .kl-process-copy h4 { font-family: inherit; font-weight: 600; font-size: clamp(15px,1.5vw,22px); line-height: 1.3; margin: 0; color: #432d1c; overflow-wrap: anywhere; }
.kl-process .kl-process-copy p { font-size: clamp(13px,1.15vw,17px); line-height: 1.45; margin: 0; color: #594333; overflow-wrap: anywhere; }
.kl-process .kl-process-top .kl-process-copy p { order: -1; }
.kl-process .kl-process-bottom .kl-process-card { border: 1px solid #c9ae91; background: linear-gradient(140deg,#fff7ec,#f1dfc9); }
.kl-process .kl-process-bottom .kl-process-icon { min-height: 70px; color: #fff8ef; background: linear-gradient(120deg,#704c2e,#ad7c42); }
.kl-process .kl-process-bottom .kl-process-icon svg { width: 60px; height: 60px; }
.kl-process .kl-process-bottom .kl-process-copy { flex: 1; justify-content: space-between; padding: 16px 8px 22px; }
@media (max-width: 1099px) {
 .kl-process .kl-process-list { display: flex; flex-direction: column; gap: 16px; padding: 0 0 0 28px; max-width: 760px; margin: auto; }
 .kl-process .kl-process-list::before { top: 0; bottom: 0; left: 7px; right: auto; width: 3px; height: auto; }
 .kl-process .kl-process-list::after { display: none; }
 .kl-process .kl-process-step { padding: 0; text-align: left; }
 .kl-process .kl-process-top::after, .kl-process .kl-process-bottom::after { content: ''; position: absolute; top: 50%; bottom: auto; left: -19px; width: 11px; height: 11px; background: #a47747; border-radius: 50%; transform: translate(-50%,-50%); }
 .kl-process .kl-process-bottom::before { display: none; }
 .kl-process .kl-process-step .kl-process-card { display: flex; flex-direction: row; justify-content: flex-start; align-items: stretch; border: 1px solid #c9ae91; background: #fff7ec; min-height: 100px; }
 .kl-process .kl-process-step .kl-process-icon { order: 0; flex: 0 0 clamp(58px,12vw,90px); min-height: 0; background: linear-gradient(120deg,#704c2e,#ad7c42); color: #fff8ef; }
 .kl-process .kl-process-step .kl-process-icon svg { width: 44px; height: 44px; }
 .kl-process .kl-process-step .kl-process-copy { flex: 1; min-width: 0; justify-content: center; padding: 14px; gap: 6px; }
 .kl-process .kl-process-top .kl-process-copy p { order: 0; }
 .kl-process .kl-process-copy h4 { font-size: 17px; }
 .kl-process .kl-process-copy p { font-size: 14px; }
}
`;

export const LocationsSection = () => (
  <section className="kl-process" aria-labelledby="kl-process-title">
    <style>{journeyStyles}</style>
    <div className="kl-process-inner">
      <header className="kl-process-heading">
        <h2 id="kl-process-title">Your Journey with Kolors Luxe</h2>
        <p>Seamless, Professional, and Personalized — Here’s how we guide you from inquiry to recovery.</p>
      </header>
      <h3 className="kl-process-subheading">Journey to Medical Treatment in India</h3>
      <ol className="kl-process-list">
        {steps.map(({ title, description, icon }, index) => {
          const top = index % 2 === 0;
          // Stagger alternating stages; mobile uses the original DOM order.
          const start = Math.floor(index / 2) * 4 + (top ? 1 : 2);
          return (
            <li key={title} className={`kl-process-step ${top ? 'kl-process-top' : 'kl-process-bottom'}`} style={{ gridColumn: `${start} / span ${top ? 3 : 4}` }}>
              <div className="kl-process-card">
                <div className="kl-process-icon"><JourneyIcon kind={icon} /></div>
                <div className="kl-process-copy"><h4>{title}</h4><p>{description}</p></div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);
