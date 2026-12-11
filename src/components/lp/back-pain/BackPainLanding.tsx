/* eslint-disable @next/next/no-img-element -- static landing-page media, served as-is (images.unoptimized) */
import "./back-pain.css";
import { asset } from "./asset";
import Centres from "./Centres";
import BackPainBehaviour from "./BackPainBehaviour";

const HERO_VIDEO = asset("hero-mobile.mp4");

/** Hero media: looping video on phones, still photo on desktop. */
function HeroMedia() {
  return (
    <div className="hero-media">
      <picture>
        <source media="(max-width: 1023.98px)" srcSet={asset("hero-mobile-poster.webp")} />
        <img
          src={asset("hero-desktop.webp")}
          alt="Stance physiotherapist guiding a patient through a reformer exercise"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <video
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        poster={asset("hero-mobile-poster.webp")}
      />
    </div>
  );
}

/**
 * /lp/back-pain — Google Ads landing page for back pain.
 * One page with two layouts: mobile below 1024px, desktop from 1024px.
 * Styles are scoped to #bp-lp in back-pain.css.
 */
export default function BackPainLanding() {
  return (
    <div id="bp-lp">
      <div className="page">

        <header className="top">
          <div className="wrap">
            <a className="logo" href="#top" aria-label="Stance Health"><img src={asset("stance-logo-white.png")} alt="Stance Health" width="107" height="32" /></a>
            <a className="btn btn-primary" href="https://book.stance.health/stance-health" data-cta="header"><span className="m-only">Book Assessment</span><span className="d-only">Book My Back Assessment</span></a>
          </div>
        </header>


        <section className="hero navy" id="top">
          <HeroMedia />
          <div className="wrap hero-content">
            <p className="hero-eyebrow">Personalised back pain treatment</p>
            <h1 className="sec-head">Physiotherapy for Back Pain in <span className="mark">Bangalore</span></h1>
            <p className="para">Find out why your back keeps hurting, then fix it.</p>
            <a className="btn btn-primary" id="book" href="https://book.stance.health/stance-health" data-cta="hero">Start My Recovery</a>
          </div>
        </section>


        <section className="sec tint trust-sec" style={{padding: "1.25rem 0"}}>
          <div className="wrap">
            <div className="trust rv">
              <div><span className="t-ico g" aria-hidden="true"><img src={asset("google-g.png")} alt="" width="48" height="48" /></span><b>4.9/5</b><small>450+ Google reviews</small></div>
              <div><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M15 19l2 2l4 -4" /></svg></span><b>70,000+</b><small>sessions delivered</small></div>
              <div><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /> <path d="M16 3.13a4 4 0 0 1 0 7.75" /> <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" /></svg></span><b>5,100+</b><small>patients treated</small></div>
              <div><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1l0 -10" /> <path d="M7 20l10 0" /> <path d="M9 16l0 4" /> <path d="M15 16l0 4" /> <path d="M8 12l3 -3l2 2l3 -3" /></svg></span><b>6</b><small>data systems</small></div>
            </div>
          </div>
        </section>


        <section className="sec" id="symptoms">
          <div className="wrap">
            <p className="eyebrow rv">Sound familiar</p>
            <h2 className="section-title rv">Is this <span className="mark">you?</span></h2>
            <ul className="sym-grid rv">
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M22 17v-3h-20" /> <path d="M2 8v9" /> <path d="M12 14h10v-2a3 3 0 0 0 -3 -3h-7v5" /></svg></span><b>Morning Back Stiffness</b><p>Tight on waking or after sitting for long.</p></li>
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 20l5 -.5l1 -2" /> <path d="M18 20v-5h-5.5l2.5 -6.5l-5.5 1l1.5 2" /></svg></span><b>Pain While Bending or Lifting</b><p>Picking things up or lifting weights triggers pain.</p></li>
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 11a2 2 0 0 1 2 2v2h10v-2a2 2 0 1 1 4 0v4a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2" /> <path d="M5 11v-5a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v5" /> <path d="M6 19v2" /> <path d="M18 19v2" /></svg></span><b>Pain After Prolonged Sitting</b><p>Builds up at a desk, while driving or sitting still.</p></li>
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" /></svg></span><b>Pain Travelling Into the Leg</b><p>Pain, tingling or numbness into the buttock or leg.</p></li>
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12h1" /> <path d="M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2" /> <path d="M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1" /> <path d="M9 12h6" /> <path d="M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1" /> <path d="M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2" /> <path d="M22 12h-1" /></svg></span><b>Back Pain After Exercise</b><p>Flares up after the gym, running or sport.</p></li>
              <li className="sym-tile"><span className="sym-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 9l4 0l0 -4" /> <path d="M3 3l6 6" /> <path d="M5 15l4 0l0 4" /> <path d="M3 21l6 -6" /> <path d="M19 9l-4 0l0 -4" /> <path d="M15 9l6 -6" /> <path d="M19 15l-4 0l0 4" /> <path d="M15 15l6 6" /></svg></span><b>Restricted Movement</b><p>Hard to bend, twist or stand up straight.</p></li>
            </ul>
            <div className="sym-cta rv"><a className="btn btn-primary" href="https://book.stance.health/stance-health">Book My Back Assessment</a></div>
          </div>
        </section>


        <section className="sec tint" id="causes">
          <div className="wrap">
            <p className="eyebrow rv">Understand the contributing factors</p>
            <h2 className="section-title rv">Why Does Your Back Pain Keep <span className="mark">Coming Back?</span></h2>
            <div className="fx rv">
              <div className="fx-tabs" role="tablist" aria-label="Contributing factors">
                <button className="fx-tab" type="button" role="tab" id="fx-t1" aria-controls="fx-p1" aria-selected="true"><span className="fx-n">01</span><span className="fx-l">Reduced Core and Hip Strength</span></button>
                <button className="fx-tab" type="button" role="tab" id="fx-t2" aria-controls="fx-p2" aria-selected="false" tabIndex={-1}><span className="fx-n">02</span><span className="fx-l">Prolonged Sitting and Movement Habits</span></button>
                <button className="fx-tab" type="button" role="tab" id="fx-t3" aria-controls="fx-p3" aria-selected="false" tabIndex={-1}><span className="fx-n">03</span><span className="fx-l">Disc Changes and Spinal Degeneration</span></button>
                <button className="fx-tab" type="button" role="tab" id="fx-t4" aria-controls="fx-p4" aria-selected="false" tabIndex={-1}><span className="fx-n">04</span><span className="fx-l">Sudden Changes in Physical Load</span></button>
                <button className="fx-tab" type="button" role="tab" id="fx-t5" aria-controls="fx-p5" aria-selected="false" tabIndex={-1}><span className="fx-n">05</span><span className="fx-l">Nerve Irritation</span></button>
                <button className="fx-tab" type="button" role="tab" id="fx-t6" aria-controls="fx-p6" aria-selected="false" tabIndex={-1}><span className="fx-n">06</span><span className="fx-l">Stress and Poor Sleep</span></button>
              </div>
              <div className="fx-panels">
                <div className="fx-panel" role="tabpanel" id="fx-p1" aria-labelledby="fx-t1">
                  <span className="fx-big" aria-hidden="true">01</span>
                  <h3>Reduced Core and Hip Strength</h3>
                  <p>Weak or poorly coordinated core and hip muscles leave your back to take more load.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Core control, hip strength and coordination.</div><div className="fx-fact"><span className="fx-stat ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" /> <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" /> <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" /> <path d="M4 20h14" /></svg></span><p>People with low back pain have measurably weaker hip abductor and extensor muscles than people without it.</p><cite><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6454257/" target="_blank" rel="noopener">Systematic review &amp; meta-analysis</a></cite></div></div>
                </div>
                <div className="fx-panel" role="tabpanel" id="fx-p2" aria-labelledby="fx-t2" hidden>
                  <span className="fx-big" aria-hidden="true">02</span>
                  <h3>Prolonged Sitting and Movement Habits</h3>
                  <p>Long hours of sitting and repetitive tasks lower your back&#x27;s tolerance to daily load.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Spinal mobility and movement patterns.</div><div className="fx-fact"><b className="fx-stat">47%</b><p>higher odds of low back pain with more workplace sitting, and cutting sitting time has reduced pain in trials.</p><cite><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8666269/" target="_blank" rel="noopener">Systematic review, IJBNPA 2021</a></cite></div></div>
                </div>
                <div className="fx-panel" role="tabpanel" id="fx-p3" aria-labelledby="fx-t3" hidden>
                  <span className="fx-big" aria-hidden="true">03</span>
                  <h3>Disc Changes and Spinal Degeneration</h3>
                  <p>Disc and joint changes are common with age, and scans don&#x27;t always explain pain.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Symptoms and movement response.</div><div className="fx-fact"><b className="fx-stat">96%</b><p>of pain-free 80-year-olds show disc degeneration on MRI, and so do 37% of pain-free 20-year-olds.</p><cite><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/" target="_blank" rel="noopener">Brinjikji et al., AJNR 2015</a></cite></div></div>
                </div>
                <div className="fx-panel" role="tabpanel" id="fx-p4" aria-labelledby="fx-t4" hidden>
                  <span className="fx-big" aria-hidden="true">04</span>
                  <h3>Sudden Changes in Physical Load</h3>
                  <p>Ramping up training or lifting too soon can exceed your current capacity.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Strength and load tolerance.</div><div className="fx-fact"><span className="fx-stat ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" /> <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" /> <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" /> <path d="M4 20h14" /></svg></span><p>Rapid spikes in training load, above what you are used to, explain a large share of injuries.</p><cite><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7534940/" target="_blank" rel="noopener">Gabbett, training-load research</a></cite></div></div>
                </div>
                <div className="fx-panel" role="tabpanel" id="fx-p5" aria-labelledby="fx-t5" hidden>
                  <span className="fx-big" aria-hidden="true">05</span>
                  <h3>Nerve Irritation</h3>
                  <p>An irritated spinal nerve can send pain, tingling or weakness into the leg.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Leg symptoms and movement response.</div><div className="fx-fact"><b className="fx-stat">63%</b><p>of herniated discs regressed with non-surgical care in a pooled analysis of 38 studies.</p><cite><a href="https://link.springer.com/article/10.1186/s12891-020-03548-z" target="_blank" rel="noopener">Wang et al., BMC Musculoskelet Disord 2020</a></cite></div></div>
                </div>
                <div className="fx-panel" role="tabpanel" id="fx-p6" aria-labelledby="fx-t6" hidden>
                  <span className="fx-big" aria-hidden="true">06</span>
                  <h3>Stress and Poor Sleep</h3>
                  <p>Stress and poor sleep can raise pain sensitivity and slow recovery.</p>
                  <div className="fx-assess"><div className="fx-row"><span>What we assess</span>Sleep, stress and activity tolerance.</div><div className="fx-fact"><span className="fx-stat ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" /> <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" /> <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" /> <path d="M4 20h14" /></svg></span><p>In 1,246 people with acute low back pain, poorer sleep was strongly linked to higher pain intensity.</p><cite><a href="https://pubmed.ncbi.nlm.nih.gov/24782195/" target="_blank" rel="noopener">Alsaadi et al., Arthritis &amp; Rheumatology 2014</a></cite></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="sec" id="match">
          <div className="wrap">
            <p className="eyebrow rv">Your back pain assessment</p>
            <h2 className="section-title rv">What we <span className="mark">test</span></h2>
            <p className="para rv">Your physio picks the tests that fit your symptoms, so nothing is guesswork.</p>
            <div className="wt-stats rv">
              <div><b>25</b><span>clinical checks</span></div>
              <div><b>7</b><span>body areas</span></div>
              <div><b>10</b><span>VALD force tests</span></div>
            </div>
            <div className="wt-acc rv">
              <details className="wt-card" open><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" /> <path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" /> <path d="M11.993 16.75l2.747 -2.815a1.9 1.9 0 0 0 0 -2.632a1.775 1.775 0 0 0 -2.56 0l-.183 .188l-.183 -.189a1.775 1.775 0 0 0 -2.56 0a1.899 1.899 0 0 0 0 2.632l2.738 2.825l.001 -.009" /></svg></span><span className="wt-t"><b>Pain &amp; history</b></span><span className="wt-c">4</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Pain score (0–10)</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Pain history, what makes it worse or better, and a body chart</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Work, activity and medical history</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Goals with target dates</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 20l5 -.5l1 -2" /> <path d="M18 20v-5h-5.5l2.5 -6.5l-5.5 1l1.5 2" /></svg></span><span className="wt-t"><b>Lower back movement</b></span><span className="wt-c">3</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Lumbar flexion, extension and side-bend range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Lumbar quadrant test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>McKenzie repeated movements (to find the direction that eases pain)</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16h4v4" /> <path d="M19.458 11.042c.86 -2.366 .722 -4.58 -.6 -5.9c-2.272 -2.274 -7.185 -1.045 -10.973 2.743c-3.788 3.788 -5.017 8.701 -2.744 10.974c2.227 2.226 6.987 1.093 10.74 -2.515" /></svg></span><span className="wt-t"><b>Hip mobility</b></span><span className="wt-c">3</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hip internal and external rotation range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Active hip extension range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>FABER, FADIR and hip quadrant</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19.875 12c.621 0 1.125 .512 1.125 1.143v5.714c0 .631 -.504 1.143 -1.125 1.143h-15.875a1 1 0 0 1 -1 -1v-5.857c0 -.631 .504 -1.143 1.125 -1.143h15.75" /> <path d="M9 12v2" /> <path d="M6 12v3" /> <path d="M12 12v3" /> <path d="M18 12v3" /> <path d="M15 12v2" /> <path d="M3 3v4" /> <path d="M3 5h18" /> <path d="M21 3v4" /></svg></span><span className="wt-t"><b>Muscle length</b></span><span className="wt-c">4</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Rectus femoris</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hip flexors</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Piriformis</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hamstrings, IT band (Ober’s) and Ely’s test</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3a3 3 0 0 1 3 3a3 3 0 1 1 -2.12 5.122l-4.758 4.758a3 3 0 1 1 -5.117 2.297l0 -.177l-.176 0a3 3 0 1 1 2.298 -5.115l4.758 -4.758a3 3 0 0 1 2.12 -5.122l-.005 -.005" /></svg></span><span className="wt-t"><b>SI-joint test cluster</b></span><span className="wt-c">5</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Sacral thrust</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Distraction</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Compression</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Thigh thrust</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Gaenslen’s</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h5.426a1 1 0 0 1 .863 .496l1.064 1.823a3 3 0 0 0 1.896 1.407l4.677 1.114a4 4 0 0 1 3.074 3.89v2.27a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1" /> <path d="M14 13l1 -2" /> <path d="M8 18v-1a4 4 0 0 0 -4 -4h-1" /> <path d="M10 12l1.5 -3" /></svg></span><span className="wt-t"><b>Ankle</b></span><span className="wt-c">2</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Ankle mobility</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Dorsiflexion lunge test</span></li></ul></details>
              <details className="wt-card"><summary className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /> <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" /></svg></span><span className="wt-t"><b>Neck &amp; upper back</b><small>When pain spreads up</small></span><span className="wt-c">4</span></summary><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Cervical quadrant test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Spurling’s test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Median nerve test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Shoulder rotation range</span></li></ul></details>
            </div>
            <div className="wt-grid">
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" /> <path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" /> <path d="M11.993 16.75l2.747 -2.815a1.9 1.9 0 0 0 0 -2.632a1.775 1.775 0 0 0 -2.56 0l-.183 .188l-.183 -.189a1.775 1.775 0 0 0 -2.56 0a1.899 1.899 0 0 0 0 2.632l2.738 2.825l.001 -.009" /></svg></span><span className="wt-t"><b>Pain &amp; history</b></span><span className="wt-c">4</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Pain score (0–10)</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Pain history, what makes it worse or better, and a body chart</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Work, activity and medical history</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Goals with target dates</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 20l5 -.5l1 -2" /> <path d="M18 20v-5h-5.5l2.5 -6.5l-5.5 1l1.5 2" /></svg></span><span className="wt-t"><b>Lower back movement</b></span><span className="wt-c">3</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Lumbar flexion, extension and side-bend range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Lumbar quadrant test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>McKenzie repeated movements (to find the direction that eases pain)</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16h4v4" /> <path d="M19.458 11.042c.86 -2.366 .722 -4.58 -.6 -5.9c-2.272 -2.274 -7.185 -1.045 -10.973 2.743c-3.788 3.788 -5.017 8.701 -2.744 10.974c2.227 2.226 6.987 1.093 10.74 -2.515" /></svg></span><span className="wt-t"><b>Hip mobility</b></span><span className="wt-c">3</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hip internal and external rotation range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Active hip extension range</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>FABER, FADIR and hip quadrant</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19.875 12c.621 0 1.125 .512 1.125 1.143v5.714c0 .631 -.504 1.143 -1.125 1.143h-15.875a1 1 0 0 1 -1 -1v-5.857c0 -.631 .504 -1.143 1.125 -1.143h15.75" /> <path d="M9 12v2" /> <path d="M6 12v3" /> <path d="M12 12v3" /> <path d="M18 12v3" /> <path d="M15 12v2" /> <path d="M3 3v4" /> <path d="M3 5h18" /> <path d="M21 3v4" /></svg></span><span className="wt-t"><b>Muscle length</b></span><span className="wt-c">4</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Rectus femoris</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hip flexors</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Piriformis</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Hamstrings, IT band (Ober’s) and Ely’s test</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3a3 3 0 0 1 3 3a3 3 0 1 1 -2.12 5.122l-4.758 4.758a3 3 0 1 1 -5.117 2.297l0 -.177l-.176 0a3 3 0 1 1 2.298 -5.115l4.758 -4.758a3 3 0 0 1 2.12 -5.122l-.005 -.005" /></svg></span><span className="wt-t"><b>SI-joint test cluster</b></span><span className="wt-c">5</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Sacral thrust</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Distraction</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Compression</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Thigh thrust</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Gaenslen’s</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h5.426a1 1 0 0 1 .863 .496l1.064 1.823a3 3 0 0 0 1.896 1.407l4.677 1.114a4 4 0 0 1 3.074 3.89v2.27a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1" /> <path d="M14 13l1 -2" /> <path d="M8 18v-1a4 4 0 0 0 -4 -4h-1" /> <path d="M10 12l1.5 -3" /></svg></span><span className="wt-t"><b>Ankle</b></span><span className="wt-c">2</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Ankle mobility</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Dorsiflexion lunge test</span></li></ul></article>
              <article className="wt-card rv"><div className="wt-h"><span className="wt-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /> <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" /></svg></span><span className="wt-t"><b>Neck &amp; upper back</b><small>When pain spreads up</small></span><span className="wt-c">4</span></div><ul className="wt-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Cervical quadrant test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Spurling’s test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Median nerve test</span></li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg><span>Shoulder rotation range</span></li></ul></article>
            </div>
          </div>
        </section>


        <section className="sec navy" id="vald">
          <div className="wrap">
            <div className="hip-top">
              <div className="hip-intro">
                <p className="eyebrow rv">Objective assessment</p>
                <h2 className="section-title rv">Measuring the mechanics <span className="mark">behind your pain.</span></h2>
                <p className="para rv">People with back pain often lose hip power, single-leg control and balanced loading. Research shows they also have weaker hip muscles and stiffer hips.</p>
              </div>
              <ul className="hip-loss rv" aria-label="Three things people with back pain lose">
                <li><span>01</span>Hip power</li>
                <li><span>02</span>Single-leg control</li>
                <li><span>03</span>Even loading</li>
              </ul>
            </div>
            <h3 className="hip-lead rv">So we test the hips, not just the spine:</h3>
            <ul className="hip-cards">
              <li className="hip-card rv"><figure className="hip-ph"><img src={asset("hip-adduction-abduction.webp")} alt="Hip adduction and abduction strength test on ForceFrame" loading="lazy" style={{objectPosition: "50% 55%"}} /></figure><div className="hip-tx"><span className="hip-n">01</span><b>Hip Adduction / Abduction</b><p>The strength of the muscles that keep your pelvis level, so your spine isn&apos;t pulled side to side. <cite className="hip-cite"><a href="https://bmcmusculoskeletdisord.biomedcentral.com/articles/10.1186/s12891-024-07463-5" target="_blank" rel="noopener" title="Pizol et al. Hip biomechanics in patients with low back pain: a systematic review. BMC Musculoskelet Disord. 2024;25:415">(Pizol et al., 2024)</a></cite></p></div></li>
              <li className="hip-card rv"><figure className="hip-ph"><img src={asset("hip-extension.webp")} alt="Prone hip extension strength test on ForceFrame" loading="lazy" style={{objectPosition: "40% 60%"}} /></figure><div className="hip-tx"><span className="hip-n">02</span><b>Hip Extension</b><p>How much force your glutes make, so they do the lifting instead of your lower back. <cite className="hip-cite"><a href="https://bmcmusculoskeletdisord.biomedcentral.com/articles/10.1186/s12891-024-07463-5" target="_blank" rel="noopener" title="Pizol et al. Hip biomechanics in patients with low back pain: a systematic review. BMC Musculoskelet Disord. 2024;25:415">(Pizol et al., 2024)</a></cite></p></div></li>
              <li className="hip-card rv"><figure className="hip-ph"><img src={asset("hip-rotation-range.webp")} alt="Physiotherapist measuring hip rotation range with a goniometer" loading="lazy" style={{objectPosition: "45% 50%"}} /></figure><div className="hip-tx"><span className="hip-n">03</span><b>Hip Rotation Range</b><p>How far your hips turn in and out. Stiff hips make your lower back twist to make up the difference. <cite className="hip-cite"><a href="https://bmcmusculoskeletdisord.biomedcentral.com/articles/10.1186/s12891-024-07463-5" target="_blank" rel="noopener" title="Pizol et al. Hip biomechanics in patients with low back pain: a systematic review. BMC Musculoskelet Disord. 2024;25:415">(Pizol et al., 2024)</a></cite></p></div></li>
              <li className="hip-card rv"><figure className="hip-ph"><img src={asset("slump-nerve-tension-test.webp")} alt="Physiotherapist performing a slump nerve tension test" loading="lazy" style={{objectPosition: "45% 45%"}} /></figure><div className="hip-tx"><span className="hip-n">04</span><b>Slump Nerve Tension Test</b><p>Whether an irritated nerve is behind the pain, tingling or tightness that runs down your leg.</p></div></li>
            </ul>
          </div>
        </section>


        <section className="sec tint" id="journey">
          <div className="wrap">
            <p className="eyebrow rv">Stance approach</p>
            <h2 className="section-title rv">Your Back Pain <span className="mark">Recovery</span></h2>
            <ol className="path">
              <li className="path-step rv"><div className="path-head"><span className="num">01</span><div><b>Initial assessment</b></div></div></li>
              <li className="path-step rv"><div className="path-head"><span className="num">02</span><div><b>Pain management with physiotherapist</b></div></div></li>
              <li className="path-step rv"><div className="path-head"><span className="num">03</span><div><b>Reassess &amp; track progress</b></div></div></li>
              <li className="path-step rv"><div className="path-head"><span className="num">04</span><div><b>Build strength and control</b></div></div></li>
              <li className="path-step rv"><div className="path-head"><span className="num">05</span><div><b>Free from back pain</b></div></div></li>
            </ol>
            <div className="cta-center rv"><a className="btn btn-primary" href="https://book.stance.health/stance-health">Book My Back Assessment</a></div>
          </div>
        </section>


        <section className="sec navy" id="why">
          <div className="wrap">
            <p className="eyebrow rv">Why Stance</p>
            <h2 className="section-title rv">What makes us <span className="mark">different</span></h2>
            <div className="cmp rv" role="table" aria-label="Regular clinic compared with Stance">
              <div className="cmp-card" aria-hidden="true"></div>
              <div className="cmp-head"></div>
              <div className="cmp-head cmp-th">Regular clinic</div>
              <div className="cmp-head cmp-st cmp-logo"><img src={asset("stance-logo-white.png")} alt="Stance" width="90" height="27" /></div>
              <div className="cmp-label"><b>Technology-driven testing</b></div>
              <div className="cmp-cell"><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span></div>
              <div className="cmp-cell cmp-st"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
              <div className="cmp-label"><b>Diagnosis double-checked against other causes</b></div>
              <div className="cmp-cell"><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span></div>
              <div className="cmp-cell cmp-st"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
              <div className="cmp-label"><b>Plan checked for blind spots</b></div>
              <div className="cmp-cell"><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span></div>
              <div className="cmp-cell cmp-st"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
              <div className="cmp-label"><b>Written plan with goals and target dates</b></div>
              <div className="cmp-cell"><span className="ci ci-half" role="img" aria-label="Sometimes"></span></div>
              <div className="cmp-cell cmp-st"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
              <div className="cmp-label"><b>Progress re-tested, not just “how does it feel?”</b></div>
              <div className="cmp-cell"><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span></div>
              <div className="cmp-cell cmp-st"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
              <div className="cmp-label last"><b>Missed sessions tracked and followed up</b></div>
              <div className="cmp-cell last"><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span></div>
              <div className="cmp-cell cmp-st last"><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span></div>
            </div>
            <div className="cmp-legend rv">
              <span><span className="ci ci-yes" role="img" aria-label="Included"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span>Included</span><span><span className="ci ci-half" role="img" aria-label="Sometimes"></span>Sometimes</span><span><span className="ci ci-no" role="img" aria-label="Usually not"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 8 8 8m0-8-8 8" /></svg></span>Usually not</span>
            </div>
            <div className="cta-center rv"><a className="btn btn-primary" href="https://book.stance.health/stance-health" data-cta="why">Book My Back Assessment</a></div>
          </div>
        </section>


        <section className="sec" id="reviews">
          <div className="wrap">
            <p className="eyebrow rv">Patient stories</p>
            <h2 className="section-title rv">Back to <span className="mark">normal</span></h2>
            <div className="marquee rv" aria-label="Patient reviews">
              <div className="track">
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Alex Joseph</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">12 years of back pain</span>
                <p className="hl">“arrived at the root cause”</p>
                <div className="full"><p>I had a lower back issue for nearly 12 years and have seen many Physios, but nobody has been able to diagnose it (piriformus? Si joint? Lower lumbar). Dr Durga spent just a hour with me in a methodical scientific fashion and arrived at the root cause. With just 2 very specific exercises and two weeks of working out, the difference was immense. Highly recommend the doctor and Stance especially for any long standing physio issues.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Sonia Rajan</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">7 months of back pain</span>
                <p className="hl">“Felt a difference in 10 sessions”</p>
                <div className="full"><p>I want to thank Stance for helping me be pain-free! Had been dealing with back pain for 7 months, tried multiple doctors and physios, but nothing worked. Sneha and Vamsi understood the issue and created a plan. Felt a difference in 10 sessions, and was confidently doing weight training by 24. Been pain-free for a month now. Trainers are super knowledgeable - highly recommend giving Stance a shot if you&#x27;re struggling.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Mayur Harke</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">5+ years of back pain</span>
                <p className="hl">“Their scientific approach to solving problem, was very effective.”</p>
                <div className="full"><p>Worked with Stance for my lower back pains that caused me chronic and acute issues for 5+ years. Their scientific approach to solving problem, was very effective.</p><p>Started with physio therapy with Carolin and then progressed with S&amp;C coach Rajat. Both were focused and encouraging.</p><p>I also worked with other therapists and coaches on occasions who were all very professional. Stance management was also very open to the feedback and worked on them promptly.</p><p>I would definitely recommend Stance and my therapist and coach.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Rahul Sharma</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Sciatica for years</span>
                <p className="hl">“I can continue normal workouts again”</p>
                <div className="full"><p>I’ve had sciatic pain, in my left lower back and hamstring, for many years. I went for relaxo therapy for a couple of weeks but that was temporary.</p><p>Only after coming to stance, understanding the problem from Surabhi and Caroline and working with them on my pain helped me manage the pain to a degree that I can continue normal workouts again.</p><p>Caroline and Surabhi have worked with me from day 1 as my coaches. They have been very patient and observant in observing my exercise patterns and guiding me in performing the right exercises.</p><p>I would recommend Stance to anyone looking for a good physio and SnC journey.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Pranav Ravikumar</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Chronic lower back pain</span>
                <p className="hl">“In the last 4 weeks, Dr. Sumesh has made my pain go away”</p>
                <div className="full"><p>I was recommended stance by my orthopaedic to manage and rehabilitate chronic lower back pain. In the last 4 weeks, Dr. Sumesh has made my pain go away through mobility and strength exercises. They have an excellent team of physiotherapists, strength and condition coaches and masseuse who work in a holistic fashion to release chronic musculoskeletal pain!</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Benoy Varghese</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Long-standing lower back pain</span>
                <p className="hl">“now I am pain free in all my functional activities”</p>
                <div className="full"><p>I had long standing lower back pain, which I had taken multiple treatments before was not able to completely resolve, stance team made a structured rehabilitation plan which helps me to recover from pain and now I am pain free in all my functional activities, special thanks to prajwal and Shreya for helping me for my recovery. ,thank you and my sincere gratitude to the team.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Shwetha Ganiga</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Back pain & fitness</span>
                <p className="hl">“helped me understand what was contributing to my back pain”</p>
                <div className="full"><p>I started training with Sharvari for some back pain and to improve my overall fitness, and I’m really happy with the guidance she has given me.</p><p>What stands out about her is her knowledge and attention to detail. She doesn’t just ask you to perform an exercise — she observes your posture and technique, identifies even small mistakes, and explains how to correct them. She also helped me understand what was contributing to my back pain and how to prevent it through better movement, posture, and exercise habits.</p></div>
                <button className="more" type="button" aria-haspopup="dialog">Read full review</button>
              </article>

              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Alex Joseph</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">12 years of back pain</span>
                <p className="hl">“arrived at the root cause”</p>
                <div className="full"><p>I had a lower back issue for nearly 12 years and have seen many Physios, but nobody has been able to diagnose it (piriformus? Si joint? Lower lumbar). Dr Durga spent just a hour with me in a methodical scientific fashion and arrived at the root cause. With just 2 very specific exercises and two weeks of working out, the difference was immense. Highly recommend the doctor and Stance especially for any long standing physio issues.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Sonia Rajan</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">7 months of back pain</span>
                <p className="hl">“Felt a difference in 10 sessions”</p>
                <div className="full"><p>I want to thank Stance for helping me be pain-free! Had been dealing with back pain for 7 months, tried multiple doctors and physios, but nothing worked. Sneha and Vamsi understood the issue and created a plan. Felt a difference in 10 sessions, and was confidently doing weight training by 24. Been pain-free for a month now. Trainers are super knowledgeable - highly recommend giving Stance a shot if you&#x27;re struggling.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Mayur Harke</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">5+ years of back pain</span>
                <p className="hl">“Their scientific approach to solving problem, was very effective.”</p>
                <div className="full"><p>Worked with Stance for my lower back pains that caused me chronic and acute issues for 5+ years. Their scientific approach to solving problem, was very effective.</p><p>Started with physio therapy with Carolin and then progressed with S&amp;C coach Rajat. Both were focused and encouraging.</p><p>I also worked with other therapists and coaches on occasions who were all very professional. Stance management was also very open to the feedback and worked on them promptly.</p><p>I would definitely recommend Stance and my therapist and coach.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Rahul Sharma</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Sciatica for years</span>
                <p className="hl">“I can continue normal workouts again”</p>
                <div className="full"><p>I’ve had sciatic pain, in my left lower back and hamstring, for many years. I went for relaxo therapy for a couple of weeks but that was temporary.</p><p>Only after coming to stance, understanding the problem from Surabhi and Caroline and working with them on my pain helped me manage the pain to a degree that I can continue normal workouts again.</p><p>Caroline and Surabhi have worked with me from day 1 as my coaches. They have been very patient and observant in observing my exercise patterns and guiding me in performing the right exercises.</p><p>I would recommend Stance to anyone looking for a good physio and SnC journey.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Pranav Ravikumar</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Chronic lower back pain</span>
                <p className="hl">“In the last 4 weeks, Dr. Sumesh has made my pain go away”</p>
                <div className="full"><p>I was recommended stance by my orthopaedic to manage and rehabilitate chronic lower back pain. In the last 4 weeks, Dr. Sumesh has made my pain go away through mobility and strength exercises. They have an excellent team of physiotherapists, strength and condition coaches and masseuse who work in a holistic fashion to release chronic musculoskeletal pain!</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Benoy Varghese</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Long-standing lower back pain</span>
                <p className="hl">“now I am pain free in all my functional activities”</p>
                <div className="full"><p>I had long standing lower back pain, which I had taken multiple treatments before was not able to completely resolve, stance team made a structured rehabilitation plan which helps me to recover from pain and now I am pain free in all my functional activities, special thanks to prajwal and Shreya for helping me for my recovery. ,thank you and my sincere gratitude to the team.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              <article className="story" aria-hidden="true">
                <div className="who"><img className="glogo" src={asset("google-logo.png")} alt="Google" width="32" height="32" /><div><b>Shwetha Ganiga</b><small><span className="stars" aria-label="5 out of 5 stars">★★★★★</span> · Google review</small></div></div>
                <span className="story-tag">Back pain & fitness</span>
                <p className="hl">“helped me understand what was contributing to my back pain”</p>
                <div className="full"><p>I started training with Sharvari for some back pain and to improve my overall fitness, and I’m really happy with the guidance she has given me.</p><p>What stands out about her is her knowledge and attention to detail. She doesn’t just ask you to perform an exercise — she observes your posture and technique, identifies even small mistakes, and explains how to correct them. She also helped me understand what was contributing to my back pain and how to prevent it through better movement, posture, and exercise habits.</p></div>
                <button className="more" type="button" tabIndex={-1} aria-haspopup="dialog">Read full review</button>
              </article>
              </div>
            </div>
            <div className="rev-nav">
              <button className="rev-btn prev" type="button" aria-label="Previous reviews"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button>
              <p className="marquee-hint">Swipe or use the arrows</p>
              <button className="rev-btn next" type="button" aria-label="Next reviews"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button>
            </div>
            <a className="link-arrow" href="https://maps.app.goo.gl/RHWQ7VEB45CYPAE66" target="_blank" rel="noopener">Read more reviews →</a>
          </div>
        </section>


        <section className="sec tint" id="team">
          <div className="wrap">
            <h2 className="section-title rv">Expert Care, <span className="mark">Built Around You.</span></h2>
            <p className="para rv">Meet our physiotherapists and rehabilitation professionals who bring clinical expertise and individual attention to your recovery.</p>
            <div className="team-wrap rv">
              <button className="team-nav prev" type="button" aria-label="Previous team members"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg></button>
              <div className="team-rail" id="teamRail" aria-label="Our team">
                <article className="tm"><div className="tm-photo"><img src={asset("team/anand-date.webp")} alt="Anand Date, Strength and Conditioning Coach" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Anand Date</b><small>Strength and Conditioning Coach</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/durga-joshi.webp")} alt="Durga Joshi, Lead Musculoskeletal and Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Durga Joshi</b><small>Lead Musculoskeletal and Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/srinivas-m.webp")} alt="Srinivas M, Strength and Conditioning Coach" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Srinivas M</b><small>Strength and Conditioning Coach</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/pradyumna-bopaiah.webp")} alt="Pradyumna Bopaiah, Strength and Conditioning Coach" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Pradyumna Bopaiah</b><small>Strength and Conditioning Coach</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/surbhi-paranjpe.webp")} alt="Surbhi Paranjpe, Senior Musculoskeletal and Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Surbhi Paranjpe</b><small>Senior Musculoskeletal and Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/sneha-jain.webp")} alt="Sneha Jain, Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Sneha Jain</b><small>Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/shreya-poojary.webp")} alt="Shreya Poojary, Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Shreya Poojary</b><small>Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/vanshika-tandon.webp")} alt="Vanshika Tandon, Musculoskeletal Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Vanshika Tandon</b><small>Musculoskeletal Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/arun-raj.webp")} alt="Arun Raj, Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Arun Raj</b><small>Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/keerthana-s.webp")} alt="Keerthana S, Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Keerthana S</b><small>Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/erica-dcosta.webp")} alt="Erica D’Costa, Musculoskeletal Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Erica D’Costa</b><small>Musculoskeletal Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/pandieswari-pandian.webp")} alt="Pandieswari Pandian, Sports Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Pandieswari Pandian</b><small>Sports Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/kiandra-fernandes.webp")} alt="Kiandra Fernandes, Musculoskeletal Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Kiandra Fernandes</b><small>Musculoskeletal Physiotherapist</small></div></article>
                <article className="tm"><div className="tm-photo"><img src={asset("team/harini-bidari.webp")} alt="Harini Bidari, Musculoskeletal Physiotherapist" width="480" height="480" loading="lazy" /></div><div className="tm-body"><b>Harini Bidari</b><small>Musculoskeletal Physiotherapist</small></div></article>
              </div>
              <button className="team-nav next" type="button" aria-label="More team members"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></button>
            </div>
            <div className="team-progress" aria-hidden="true"><i id="teamBar"></i></div>
            <div className="cta-center rv"><a className="btn btn-primary" href="https://www.stance.health/about" target="_blank" rel="noopener">Meet the Full Team</a></div>
          </div>
        </section>


        <section className="sec" id="centres">
          <div className="wrap">
            <p className="eyebrow rv">Our centres</p>
            <h2 className="section-title rv">Find one <span className="mark">near you</span></h2>
            <Centres />
          </div>
        </section>


        <section className="sec tint">
          <div className="wrap">
            <div className="split">
            <div className="split-head">
            <p className="eyebrow rv">Questions</p>
            <h2 className="section-title rv">Frequently Asked Questions <span className="mark">About Back Pain</span></h2>
            </div>
            <div className="split-body">
            <div className="faq rv">
              <details><summary>What is the most common cause of lower back pain?</summary><p>Usually several factors combine: muscles, joints, disc changes, load and movement habits. Often no single cause is found, so an assessment helps.</p></details>
              <details><summary>Can weak core muscles cause back pain?</summary><p>It can contribute, but it isn&#x27;t always the cause. We test your strength and movement to see if core training will help.</p></details>
              <details><summary>What is the difference between a slipped disc and sciatica?</summary><p>A slipped disc is a structural change in a disc. Sciatica is nerve pain travelling down the leg, which a disc can sometimes cause.</p></details>
              <details><summary>Can physiotherapy help with a slipped disc?</summary><p>For many people, yes. It helps manage symptoms, improve movement and rebuild capacity, based on your findings and medical advice.</p></details>
              <details><summary>Do I need an MRI before visiting a physiotherapist?</summary><p>Not usually. Most back pain can be assessed through your history and a physical exam. If you have an MRI, bring the report.</p></details>
              <details><summary>Is it safe to exercise when I have back pain?</summary><p>For most people, yes. The right exercise, matched to your symptoms, is a key part of recovery.</p></details>
              <details><summary>Can back pain return after physiotherapy?</summary><p>It can. Building strength and staying active helps lower the chance of it returning.</p></details>
              <details><summary>How many physiotherapy sessions will I need?</summary><p>It depends on your condition and goals. We&#x27;ll recommend a plan after your first assessment.</p></details>
              <details><summary>How long does it take to recover from back pain?</summary><p>It varies with the problem, its severity and how you respond. We review your progress throughout.</p></details>
              <details><summary>What should I wear for my first back pain assessment?</summary><p>Comfortable clothes you can move in, like a T-shirt and track pants.</p></details>
            </div>
            </div>
            </div>
          </div>
        </section>


        <section className="sec navy" id="final">
          <div className="wrap final-wrap">
            <h2 className="section-title rv">Find out why your back hurts. <span className="mark">Then fix it.</span></h2>
            <p className="para rv">Book your back assessment at any of our 6 centres.</p>
            <a className="btn btn-primary block rv" id="final-cta" href="https://book.stance.health/stance-health" data-cta="final" style={{marginTop: "1.5rem"}}>Book My Back Assessment</a>
          </div>
        </section>

        <footer>© Stance Health · Bengaluru</footer>
      </div>

      <dialog className="review-dlg" id="reviewDlg" aria-label="Full review">
        <button className="dlg-close" type="button" aria-label="Close">×</button>
        <div className="dlg-body"></div>
      </dialog>
      <BackPainBehaviour heroVideo={HERO_VIDEO} />
    </div>
  );
}
