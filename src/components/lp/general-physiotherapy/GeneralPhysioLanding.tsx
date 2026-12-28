/* eslint-disable @next/next/no-img-element -- static landing-page media, served as-is (images.unoptimized) */
import "./general-physiotherapy.css";
import { asset } from "./asset";
import GeneralPhysioBehaviour from "./GeneralPhysioBehaviour";

/**
 * /lp/general-physiotherapy — Google Ads landing page for general physiotherapy.
 * Responsive: mobile hero plays a looping video, desktop keeps the still photo.
 * Styles are scoped to #gp-lp in general-physiotherapy.css.
 */
export default function GeneralPhysioLanding() {
  return (
    <div id="gp-lp">
        <header className="site-header">
          <div className="wrap">
            <span className="logo">
              <img src={asset("stance-logo-white.png")} alt="Stance Health" width="120" height="36" />
            </span>
            <a className="btn-primary" href="https://book.stance.health/stance-health">Book Assessment</a>
          </div>
        </header>
        <main>
          {/* 01 HERO + 02 TRUST STRIP */}
          <section className="hero" id="top">
            <div className="hero-main">
              <picture className="hero-bg">
                <img src={asset("hero-desktop.webp")} alt="" width="1920" height="1080" fetchPriority="high" />
              </picture>
              <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
                <source src={asset("hero-mobile.mp4")} type="video/mp4" media="(max-width: 767px)" />
              </video>
              <div className="hero-tint" aria-hidden="true"></div>
              <div className="hero-fade" aria-hidden="true"></div>
              <div className="wrap hero-content">
                <p className="eyebrow">Personalised physiotherapy &amp; rehabilitation</p>
                <h1 className="hero-title">Best Physiotherapy<br className="br-d" /> Clinic in <span>Bangalore</span></h1>
                <p className="lead">Expert physiotherapy, objective movement assessments and personalised recovery plans to help you move with greater comfort, strength and confidence.</p>
                <div className="btn-row">
                  <a className="btn-primary" href="https://book.stance.health/stance-health">Book Assessment</a>
                </div>
              </div>
            </div>
            <div className="trust-strip">
              <div className="wrap">
                <ul className="clean" aria-label="Why patients trust Stance">
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"></path>
                    </svg>4.9/5 from 1,200+ reviews</li>
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12h4l3-7 5 14 3-7h5"></path>
                    </svg>68,000+ sessions delivered</li>
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="9" cy="8" r="3.5"></circle>
                      <path d="M2.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6M16 4.6a3.5 3.5 0 010 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7"></path>
                    </svg>4,800+ patients treated</li>
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 10L12 5 2 10l10 5 10-5z"></path>
                      <path d="M6 12v5c3 2 9 2 12 0v-5"></path>
                    </svg>MPT-qualified physiotherapists</li>
                </ul>
              </div>
            </div>
          </section>
          {/* 03 WHAT BRINGS YOU IN */}
          <section className="sec band-dark" id="concerns">
            <div className="wrap">
              <div className="sec-intro">
                <h2 className="section-title">What Is Affecting <span>Your Movement?</span></h2>
                <p className="sub-txt">Different conditions can affect how you move, feel and function. Choose what best describes your concern to explore the right physiotherapy approach.</p>
              </div>
              <div className="grid g3 concerns-grid">
                <a className="card concern" href="https://book.stance.health/stance-health?concern=back-neck-pain">
                  <div className="concern-top">
                    <span className="icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                        <path d="M8 20h8M12 16v4"></path>
                      </svg>
                    </span>
                    <span className="concern-num">01</span>
                  </div>
                  <h3 className="sm-head">Back, Neck &amp; Spine Conditions</h3>
                  <p className="para">Persistent back pain, cervical stiffness or discomfort associated with prolonged sitting and movement.</p>
                  <div className="concern-clin">
                    <p className="clin-label">Clinical focus</p>
                    <ul className="clean chips">
                      <li>Lumbar spondylosis</li>
                      <li>Cervical spondylosis</li>
                      <li>Disc herniation</li>
                      <li>Radiculopathy</li>
                      <li>Mechanical low back pain</li>
                    </ul>
                  </div>
                  <span className="concern-go">Book for this <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg></span>
                </a>
                <a className="card concern" href="https://book.stance.health/stance-health?concern=knee-pain">
                  <div className="concern-top">
                    <span className="icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20h4v-4h4v-4h4V8h4"></path>
                      </svg>
                    </span>
                    <span className="concern-num">02</span>
                  </div>
                  <h3 className="sm-head">Knee &amp; Lower Limb Conditions</h3>
                  <p className="para">Knee pain during walking, climbing stairs, squatting or returning to physical activity.</p>
                  <div className="concern-clin">
                    <p className="clin-label">Clinical focus</p>
                    <ul className="clean chips">
                      <li>Knee osteoarthritis</li>
                      <li>Patellofemoral pain syndrome</li>
                      <li>Meniscal injuries</li>
                      <li>Ligament injuries</li>
                      <li>Tendinopathy</li>
                    </ul>
                  </div>
                  <span className="concern-go">Book for this <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg></span>
                </a>
                <a className="card concern" href="https://book.stance.health/stance-health?concern=post-surgery">
                  <div className="concern-top">
                    <span className="icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"></path>
                      </svg>
                    </span>
                    <span className="concern-num">03</span>
                  </div>
                  <h3 className="sm-head">Post-Surgical Rehabilitation</h3>
                  <p className="para">Structured rehabilitation to restore mobility, strength and functional independence following surgery.</p>
                  <div className="concern-clin">
                    <p className="clin-label">Clinical focus</p>
                    <ul className="clean chips">
                      <li>ACL reconstruction</li>
                      <li>Total knee replacement</li>
                      <li>Total hip replacement</li>
                      <li>Rotator cuff repair</li>
                      <li>Spinal surgery</li>
                    </ul>
                  </div>
                  <span className="concern-go">Book for this <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg></span>
                </a>
                <a className="card concern" href="https://book.stance.health/stance-health?concern=sports-injury">
                  <div className="concern-top">
                    <span className="icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="13" cy="4" r="2"></circle>
                        <path d="M7 21l3-6 3 2v4M10 15l1-6 4 3h4M6 11l5-2"></path>
                      </svg>
                    </span>
                    <span className="concern-num">04</span>
                  </div>
                  <h3 className="sm-head">Sports &amp; Activity-Related Injuries</h3>
                  <p className="para">Injuries and recurring discomfort that affect training, athletic performance and everyday activity.</p>
                  <div className="concern-clin">
                    <p className="clin-label">Clinical focus</p>
                    <ul className="clean chips">
                      <li>Muscle strains</li>
                      <li>Ligament sprains</li>
                      <li>Achilles tendinopathy</li>
                      <li>Tennis elbow</li>
                      <li>Running-related injuries</li>
                    </ul>
                  </div>
                  <span className="concern-go">Book for this <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg></span>
                </a>
                <a className="card concern concern-unsure" href="https://book.stance.health/stance-health?concern=not-sure">
                  <span className="icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"></path>
                    </svg>
                  </span>
                  <h3 className="sm-head">Not Sure What’s Causing It?</h3>
                  <p className="para">You don’t need a confirmed diagnosis to get started. Our physiotherapists assess your symptoms, movement patterns and physical capabilities to identify possible contributing factors and guide your next steps.</p>
                  <span className="concern-btn">Book an Assessment</span>
                </a>
              </div>
            </div>
          </section>
          {/* 04 YOUR FIRST VISIT (same layout as the Hebbal "Your Journey" section) */}
          <section className="sec band-navy" id="first-visit">
            <div className="wrap">
              <div className="journey-head">
                <h2 className="section-title journey-title">A Clearer Understanding of Your Body <span>Starts Here.</span></h2>
                <p className="sub-txt journey-sub">Your first visit goes beyond identifying where it hurts. We assess how your body moves, functions and responds to physical load.</p>
              </div>
              <ol className="clean journey">
                <li>
                  <span className="j-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"></path>
                    </svg>
                  </span>
                  <span className="j-step">Step 1</span>
                  <h3>Clinical History &amp; Symptom Assessment</h3>
                </li>
                <li>
                  <span className="j-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="5" r="2"></circle>
                      <path d="M12 7v6M8 21l4-8 4 8M6 10h12"></path>
                    </svg>
                  </span>
                  <span className="j-step">Step 2</span>
                  <h3>Musculoskeletal Examination</h3>
                </li>
                <li>
                  <span className="j-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                    </svg>
                  </span>
                  <span className="j-step">Step 3</span>
                  <h3>Objective Strength &amp; Movement Testing</h3>
                </li>
                <li>
                  <span className="j-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"></path>
                      <path d="M14 3v5h5M9 13h6M9 17h6"></path>
                    </svg>
                  </span>
                  <span className="j-step">Step 4</span>
                  <h3>Clinical Findings &amp; Report</h3>
                </li>
                <li>
                  <span className="j-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 17l6-6 4 4 8-8"></path>
                      <path d="M15 7h6v6"></path>
                    </svg>
                  </span>
                  <span className="j-step">Step 5</span>
                  <h3>Personalised Rehabilitation Plan</h3>
                </li>
              </ol>
              <div className="sec-cta">
                <a className="btn-primary" href="https://book.stance.health/stance-health">Book Your Assessment</a>
              </div>
            </div>
          </section>
          {/* 05 PATIENT STORIES */}
          <section className="sec band-dark" id="stories">
            <div className="wrap">
              <div className="sec-intro center-intro">
                <h2 className="section-title">Real People. <span>Measurable Progress.</span></h2>
                <p className="sub-txt">Every recovery journey is different. Explore how personalised physiotherapy and structured rehabilitation have helped people work towards better movement and function.</p>
              </div>
              <div className="pt-carousel">
                <div className="track pt-track" tabIndex={0} aria-label="Patient stories">
                  <figure className="pt-card">
                    <div className="pt-inner">
                      <div className="pt-top">
                        <img className="pt-photo" src={asset("stories/anuj-jindal.webp")} alt="Anuj Jindal" width="88" height="88" />
                        <svg className="pt-mark" width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
                          <path fill="#cdfe71" d="M8 34C3 34 0 30 0 24 0 13 7 4 17 0l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9zm23 0c-5 0-8-4-8-10 0-11 7-20 17-24l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9z"></path>
                        </svg>
                      </div>
                      <blockquote>“After dealing with prolonged back pain for years, I had the opportunity of visiting Stance where I received a comprehensive assessment of my spinal condition. The transparent diagnosis and data-based assessments provided a series of relief to upkeep my rehab goals.”</blockquote>
                      <figcaption>
                        <h3>Anuj Jindal</h3>
                        <p>SVP MediAssist</p>
                        <p>Chronic Back Pain</p>
                      </figcaption>
                    </div>
                  </figure>
                  <figure className="pt-card">
                    <div className="pt-inner">
                      <div className="pt-top">
                        <img className="pt-photo" src={asset("stories/nikhil-thard.webp")} alt="Nikhil Thard" width="88" height="88" />
                        <svg className="pt-mark" width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
                          <path fill="#cdfe71" d="M8 34C3 34 0 30 0 24 0 13 7 4 17 0l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9zm23 0c-5 0-8-4-8-10 0-11 7-20 17-24l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9z"></path>
                        </svg>
                      </div>
                      <blockquote>“After consulting with the physios at Stance, they reassured me that I was undergoing progress and worked all my problems out. They explained the process of treatment and care enabled me to gain immense confidence in my abilities.”</blockquote>
                      <figcaption>
                        <h3>Nikhil Thard</h3>
                        <p>Chairman Edifice Labs</p>
                        <p>Low Back Pain</p>
                      </figcaption>
                    </div>
                  </figure>
                  <figure className="pt-card">
                    <div className="pt-inner">
                      <div className="pt-top">
                        <img className="pt-photo" src={asset("stories/ritura-biswas.webp")} alt="Ritura Biswas" width="88" height="88" />
                        <svg className="pt-mark" width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
                          <path fill="#cdfe71" d="M8 34C3 34 0 30 0 24 0 13 7 4 17 0l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9zm23 0c-5 0-8-4-8-10 0-11 7-20 17-24l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9z"></path>
                        </svg>
                      </div>
                      <blockquote>“I tore through an ACL, surgery 6 months ago and have worked with multiple people to get back to action. The thoroughness of assessment and knowledgeable consultation with the Physio at Stance helped me to understand the underlying issues which helped me to plan my recovery better.”</blockquote>
                      <figcaption>
                        <h3>Ritura Biswas</h3>
                        <p>Fintech Growth Lead</p>
                        <p>ACL &amp; Meniscus Surgery</p>
                      </figcaption>
                    </div>
                  </figure>
                  <figure className="pt-card">
                    <div className="pt-inner">
                      <div className="pt-top">
                        <img className="pt-photo" src={asset("stories/saumya-dubey.webp")} alt="Saumya Dubey" width="88" height="88" />
                        <svg className="pt-mark" width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
                          <path fill="#cdfe71" d="M8 34C3 34 0 30 0 24 0 13 7 4 17 0l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9zm23 0c-5 0-8-4-8-10 0-11 7-20 17-24l2 4c-6 3-9 8-9 13 1 0 2-1 3-1 5 0 8 4 8 9s-4 9-9 9z"></path>
                        </svg>
                      </div>
                      <blockquote>“After struggling with recurring ankle pain that kept me off the field, Stance’s comprehensive approach and technology-driven assessment identified the root cause and got me back stronger than before.”</blockquote>
                      <figcaption>
                        <h3>Saumya Dubey</h3>
                        <p>Product Leader</p>
                        <p>Recurrent Ankle Pain</p>
                      </figcaption>
                    </div>
                  </figure>
                </div>
                <div className="pt-nav">
                  <button className="pt-btn prev" type="button" aria-label="Previous story" data-dir="-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18l-6-6 6-6"></path>
                    </svg>
                  </button>
                  <button className="pt-btn next" type="button" aria-label="Next story" data-dir="1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 6l6 6-6 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="reviews-link">
                <a className="text-link" href="https://maps.app.goo.gl/RHWQ7VEB45CYPAE66" target="_blank" rel="noopener">Read our Google reviews <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg></a>
              </div>
            </div>
          </section>
          {/* 05b BUILT FOR EVERY BODY IN MOTION */}
          <section className="sec band-navy" id="every-body">
            <div className="wrap">
              <h2 className="section-title eb-title">Built for <span>Every Body in Motion</span></h2>
              <div className="eb-grid">
                <article className="eb-card">
                  <span className="eb-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="6" width="18" height="12" rx="2"></rect>
                      <path d="M11 12h2"></path>
                    </svg>
                  </span>
                  <h3>Desk-Job Professionals</h3>
                  <p>Address musculoskeletal discomfort, postural loading and movement restrictions associated with prolonged sitting and repetitive work patterns.</p>
                  <div className="eb-focus">
                    <p className="eb-focus-label">Focus</p>
                    <ul>
                      <li>Cervical mobility</li>
                      <li>Thoracic mobility</li>
                      <li>Lumbar stability</li>
                      <li>Postural endurance</li>
                    </ul>
                  </div>
                </article>
                <article className="eb-card">
                  <span className="eb-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z"></path>
                    </svg>
                  </span>
                  <h3>Recovering from Injury</h3>
                  <p>Restore joint mobility, muscle strength, neuromuscular control and functional capacity through progressive rehabilitation.</p>
                  <div className="eb-focus">
                    <p className="eb-focus-label">Focus</p>
                    <ul>
                      <li>ROM restoration</li>
                      <li>Muscle activation</li>
                      <li>Balance</li>
                      <li>Functional retraining</li>
                    </ul>
                  </div>
                </article>
                <article className="eb-card">
                  <span className="eb-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M8.5 12.5l2.5 2.5 4.5-5"></path>
                    </svg>
                  </span>
                  <h3>Runners &amp; Gym-Goers</h3>
                  <p>Identify strength imbalances, mobility restrictions and load-management issues that may contribute to recurring injuries.</p>
                  <div className="eb-focus">
                    <p className="eb-focus-label">Focus</p>
                    <ul>
                      <li>Lower-limb strength</li>
                      <li>Dynamic stability</li>
                      <li>Movement mechanics</li>
                      <li>Load tolerance</li>
                    </ul>
                  </div>
                </article>
                <article className="eb-card">
                  <span className="eb-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"></path>
                      <path d="M10 20.5a2 2 0 004 0"></path>
                    </svg>
                  </span>
                  <h3>Athletes</h3>
                  <p>Improve physical capacity and sport-specific movement through objective testing and progressive strength and conditioning.</p>
                  <div className="eb-focus">
                    <p className="eb-focus-label">Focus</p>
                    <ul>
                      <li>Force production</li>
                      <li>Power</li>
                      <li>Asymmetry</li>
                      <li>Agility</li>
                      <li>Return-to-sport readiness</li>
                    </ul>
                  </div>
                </article>
              </div>
            </div>
          </section>
          {/* 06 HOW TREATMENT WORKS */}
          <section className="sec band-dark" id="treatment">
            <div className="wrap">
              <div className="sec-intro">
                <h2 className="section-title">How Treatment <span>Works.</span></h2>
                <p className="sub-txt">What actually happens in your sessions. Most plans combine several of these, changing as you improve.</p>
              </div>
              <div className="treat">
                <article className="card">
                  <span className="icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 11V6a2 2 0 014 0v5M11 10V4a2 2 0 014 0v6M15 10V6a2 2 0 014 0v7a8 8 0 01-8 8h-1a6 6 0 01-5-3l-2-4a2 2 0 013-2l2 2"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 className="sm-head">Manual Therapy</h3>
                    <p className="para">Hands-on techniques to ease joint and soft-tissue stiffness.</p>
                    <p className="suits"><b>Clinical techniques:</b> Joint mobilisation · Soft-tissue mobilisation</p>
                  </div>
                </article>
                <article className="card">
                  <span className="icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="13" cy="4" r="2"></circle>
                      <path d="M7 21l3-6 3 2v4M10 15l1-6 4 3h4M6 11l5-2"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 className="sm-head">Therapeutic Exercise &amp; Rehabilitation</h3>
                    <p className="para">Targeted exercises to rebuild strength, mobility, stability and control.</p>
                    <p className="suits"><b>Clinical techniques:</b> Mobility exercises · Progressive resistance training · Motor control exercises</p>
                  </div>
                </article>
                <article className="card">
                  <span className="icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 className="sm-head">Strength &amp; Conditioning</h3>
                    <p className="para">Progressive training with our coaches to rebuild full capacity.</p>
                    <p className="suits"><b>Clinical focus:</b> Progressive overload · Muscular endurance · Functional strength</p>
                  </div>
                </article>
                <article className="card">
                  <span className="icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 className="sm-head">Movement &amp; Functional Retraining</h3>
                    <p className="para">Changing how you sit, lift, walk or run, so the problem doesn’t return.</p>
                    <p className="suits"><b>Clinical focus:</b> Gait training · Balance and proprioception · Functional movement · Return-to-sport training</p>
                  </div>
                </article>
              </div>
              <div className="sec-cta">
                <a className="btn-primary" href="https://book.stance.health/stance-health">Book Your Assessment</a>
              </div>
            </div>
          </section>
          {/* 07 WHY STANCE */}
          <section className="sec band-navy" id="why">
            <div className="wrap">
              <div className="why-head why-head-c">
                <p className="why-eyebrow">Why Stance</p>
                <h2 className="section-title">What makes us <span>different</span></h2>
              </div>
              <div className="vs">
                <div className="vs-hl" aria-hidden="true"></div>
                <table className="vs-table">
                  <caption className="sr">Conventional physiotherapy approach compared with the Stance approach</caption>
                  <colgroup>
                    <col />
                    <col className="vs-c" />
                    <col className="vs-c" />
                  </colgroup>
                  <thead>
                    <tr>
                      <td className="vs-param"></td>
                      <th scope="col">
                        <span className="vs-head">Conventional approach</span>
                      </th>
                      <th scope="col" className="vs-us">
                        <img className="vs-logo" src={asset("stance-logo-white.png")} alt="Stance Health" width="120" height="36" />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Initial evaluation</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Symptom-focused</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Comprehensive MSK assessment</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Movement analysis</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Basic observation</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Structured movement assessment</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Strength evaluation</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Manual assessment</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Objective testing where appropriate</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Treatment planning</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Generalised exercises</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Individualised rehabilitation</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Progress tracking</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Subjective feedback</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Measurable functional progress</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <span className="vs-title">Recovery goals</span>
                      </th>
                      <td className="vs-conv">
                        <span className="vs-cell">
                          <span className="vs-ic vs-ic-conv" aria-hidden="true"></span>
                          <span><span className="vs-mlabel">Conventional</span>Pain reduction</span>
                        </span>
                      </td>
                      <td className="vs-us">
                        <span className="vs-cell vs-stance">
                          <span className="vs-ic vs-ic-yes" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span><span className="vs-mlabel">At Stance</span>Pain, function and physical capacity</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="sec-cta">
                <a className="btn-primary" href="https://book.stance.health/stance-health">Book My Assessment</a>
              </div>
            </div>
          </section>
          {/* 08 MEET THE TEAM (homepage "Meet the Team" layout) */}
          <section className="sec band-dark" id="team">
            <div className="wrap">
              <div className="center-head">
                <h2 className="sec-head">Expert Care, <span>Built Around You.</span></h2>
                <p className="sec-sub">Meet our physiotherapists and rehabilitation professionals who bring clinical expertise and individual attention to your recovery.</p>
              </div>
              <div className="carousel">
                <button className="car-btn prev" type="button" aria-label="Previous team member" data-dir="-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6"></path>
                  </svg>
                </button>
                <button className="car-btn next" type="button" aria-label="Next team member" data-dir="1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l6 6-6 6"></path>
                  </svg>
                </button>
                <div className="track m-track" tabIndex={0} aria-label="Our team">
                  <article className="m-card">
                    <img src={asset("team/durga-joshi.webp")} alt="Durga Joshi, Lead Musculoskeletal and Sports Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Durga Joshi</h3>
                      <p>Lead Musculoskeletal and Sports Physiotherapist · 12+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/anand-date.webp")} alt="Anand Date, Strength and Conditioning Coach" loading="lazy" />
                    <div className="m-name">
                      <h3>Anand Date</h3>
                      <p>Strength and Conditioning Coach · 15+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/surbhi-paranjpe.webp")} alt="Surbhi Paranjpe, Senior Musculoskeletal and Sports Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Surbhi Paranjpe</h3>
                      <p>Senior Musculoskeletal and Sports Physiotherapist · 5+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/vignesh-seetharaman.webp")} alt="Vignesh Seetharaman, Sports Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Vignesh Seetharaman</h3>
                      <p>Sports Physiotherapist · 6+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/harini-bidari.webp")} alt="Harini Bidari, Musculoskeletal Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Harini Bidari</h3>
                      <p>Musculoskeletal Physiotherapist · 5+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/pradyumna-bopaiah.webp")} alt="Pradyumna Bopaiah, Strength and Conditioning Coach" loading="lazy" />
                    <div className="m-name">
                      <h3>Pradyumna Bopaiah</h3>
                      <p>Strength and Conditioning Coach · 10+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/kiandra-fernandes.webp")} alt="Kiandra Fernandes, Musculoskeletal Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Kiandra Fernandes</h3>
                      <p>Musculoskeletal Physiotherapist · 5+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/sneha-jain.webp")} alt="Sneha Jain, Sports Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Sneha Jain</h3>
                      <p>Sports Physiotherapist · 4+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/srinivas-m.webp")} alt="Srinivas M, Strength and Conditioning Coach" loading="lazy" />
                    <div className="m-name">
                      <h3>Srinivas M</h3>
                      <p>Strength and Conditioning Coach · 8+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/shreya-poojary.webp")} alt="Shreya Poojary, Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Shreya Poojary</h3>
                      <p>Physiotherapist · 4+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/vanshika-tandon.webp")} alt="Vanshika Tandon, Musculoskeletal Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Vanshika Tandon</h3>
                      <p>Musculoskeletal Physiotherapist · 4+ years</p>
                    </div>
                  </article>
                  <article className="m-card">
                    <img src={asset("team/keerthana-s.webp")} alt="Keerthana S, Sports Physiotherapist" loading="lazy" />
                    <div className="m-name">
                      <h3>Keerthana S</h3>
                      <p>Sports Physiotherapist · 4+ years</p>
                    </div>
                  </article>
                </div>
              </div>
              <div className="sec-cta">
                <a className="btn-primary" href="https://www.stance.health/about">Meet the Full Team</a>
              </div>
            </div>
          </section>
          {/* 09 OUR CENTRES (same layout as stance.health/locations/hebbal) */}
          <section className="sec band-navy" id="centres">
            <div className="wrap">
              <div className="centres-head">
                <p className="centres-eyebrow">Our Centres</p>
                <h2 className="section-title">Find Us in <span>Bengaluru</span></h2>
              </div>
              <div className="centres">
                <div className="ctabs" role="tablist" aria-label="Choose a centre">
                  <button className="ctab" type="button" role="tab" id="tab-hebbal" aria-controls="panel-hebbal" aria-selected="true" tabIndex={0}>Hebbal</button>
                  <button className="ctab" type="button" role="tab" id="tab-hsr-layout" aria-controls="panel-hsr-layout" aria-selected="false" tabIndex={-1}>HSR Layout</button>
                  <button className="ctab" type="button" role="tab" id="tab-indiranagar" aria-controls="panel-indiranagar" aria-selected="false" tabIndex={-1}>Indiranagar</button>
                  <button className="ctab" type="button" role="tab" id="tab-jp-nagar" aria-controls="panel-jp-nagar" aria-selected="false" tabIndex={-1}>JP Nagar</button>
                  <button className="ctab" type="button" role="tab" id="tab-koramangala" aria-controls="panel-koramangala" aria-selected="false" tabIndex={-1}>Koramangala</button>
                  <button className="ctab" type="button" role="tab" id="tab-whitefield" aria-controls="panel-whitefield" aria-selected="false" tabIndex={-1}>Whitefield</button>
                </div>
                <div className="cpanels">
                  <div className="cpanel is-active" role="tabpanel" id="panel-hebbal" aria-labelledby="tab-hebbal">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health Hebbal</h3>
                        <address>4th Floor, Old No 3148, 8 &amp; 491/1, Dasarahalli Main Rd, F Block, Sahakara Nagar, Byatarayanapura, Bengaluru, Karnataka 560092</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=hebbal">Book an Appointment</a>
                        <a className="btn-outline" href="https://www.google.com/maps/search/?api=1&query=Stance%20Health%20Hebbal%2C%20Dasarahalli%20Main%20Rd%2C%20Sahakar%20Nagar%2C%20Bengaluru%20560092" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://www.google.com/maps/search/?api=1&query=Stance%20Health%20Hebbal%2C%20Dasarahalli%20Main%20Rd%2C%20Sahakar%20Nagar%2C%20Bengaluru%20560092" target="_blank" rel="noopener" aria-label="Open Stance Health Hebbal in Google Maps">
                      <img src={asset("maps/hebbal.webp")} alt="Map of the Stance Health Hebbal centre" loading="lazy" style={{objectPosition: "50% 49%"}} />
                    </a>
                  </div>
                  <div className="cpanel" role="tabpanel" id="panel-hsr-layout" aria-labelledby="tab-hsr-layout">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health HSR Layout</h3>
                        <address>2nd Floor, 1555, 19th Main Rd, opp. IOCL Fuel Station, Agara, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=hsr-layout">Book an Appointment</a>
                        <a className="btn-outline" href="https://maps.app.goo.gl/RHWQ7VEB45CYPAE66" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://maps.app.goo.gl/RHWQ7VEB45CYPAE66" target="_blank" rel="noopener" aria-label="Open Stance Health HSR Layout in Google Maps">
                      <img src={asset("maps/hsr-layout.webp")} alt="Map of the Stance Health HSR Layout centre" loading="lazy" style={{objectPosition: "38% 28%"}} />
                    </a>
                  </div>
                  <div className="cpanel" role="tabpanel" id="panel-indiranagar" aria-labelledby="tab-indiranagar">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health Indiranagar</h3>
                        <address>3rd Floor, Srinivasan Towers, ESI Hospital Road, Defence Colony, Indiranagar, Bengaluru, Karnataka 560038</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=indiranagar">Book an Appointment</a>
                        <a className="btn-outline" href="https://maps.app.goo.gl/xLpXLPXRtuY8S21w8" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://maps.app.goo.gl/xLpXLPXRtuY8S21w8" target="_blank" rel="noopener" aria-label="Open Stance Health Indiranagar in Google Maps">
                      <img src={asset("maps/indiranagar.webp")} alt="Map of the Stance Health Indiranagar centre" loading="lazy" style={{objectPosition: "42% 57%"}} />
                    </a>
                  </div>
                  <div className="cpanel" role="tabpanel" id="panel-jp-nagar" aria-labelledby="tab-jp-nagar">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health JP Nagar</h3>
                        <address>Ward No. 57, 3rd Floor, V.B.R Ruddhi, 558, 9th Cross Rd, 3rd Phase, J.P. Nagar, Bengaluru, Karnataka 560078</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=jp-nagar">Book an Appointment</a>
                        <a className="btn-outline" href="https://maps.app.goo.gl/NHvNAa1mRZbmjsKv9" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://maps.app.goo.gl/NHvNAa1mRZbmjsKv9" target="_blank" rel="noopener" aria-label="Open Stance Health JP Nagar in Google Maps">
                      <img src={asset("maps/jp-nagar.webp")} alt="Map of the Stance Health JP Nagar centre" loading="lazy" style={{objectPosition: "44% 54%"}} />
                    </a>
                  </div>
                  <div className="cpanel" role="tabpanel" id="panel-koramangala" aria-labelledby="tab-koramangala">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health Koramangala</h3>
                        <address>Unit No. 22, 2nd Floor, 80 Feet Rd, S.T. Bed, 4th Block, Koramangala, Bengaluru, Karnataka 560034</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=koramangala">Book an Appointment</a>
                        <a className="btn-outline" href="https://maps.app.goo.gl/Pe6diykLUL22aLfa9" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://maps.app.goo.gl/Pe6diykLUL22aLfa9" target="_blank" rel="noopener" aria-label="Open Stance Health Koramangala in Google Maps">
                      <img src={asset("maps/koramangala.webp")} alt="Map of the Stance Health Koramangala centre" loading="lazy" style={{objectPosition: "50% 54%"}} />
                    </a>
                  </div>
                  <div className="cpanel" role="tabpanel" id="panel-whitefield" aria-labelledby="tab-whitefield">
                    <div className="cpanel-top">
                      <div>
                        <h3 className="cpanel-name">Stance Health Whitefield</h3>
                        <address>4th Floor, Kailash Parbat, No. 149, Doddanakundi, 2nd Phase, Hoodi, Whitefield, Bengaluru, Karnataka 560048</address>
                        <div className="c-hours">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                          </svg>
                          <dl>
                            <div>
                              <dt>Sunday</dt>
                              <dd>7:45 AM – 1:15 PM</dd>
                            </div>
                            <div>
                              <dt>Monday – Saturday</dt>
                              <dd>7:00 AM – 8:00 PM</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="cpanel-actions">
                        <a className="btn-primary" href="https://book.stance.health/stance-health?centre=whitefield">Book an Appointment</a>
                        <a className="btn-outline" href="https://maps.app.goo.gl/FCk4gaXCgviPFJMG8" target="_blank" rel="noopener">Get Directions</a>
                      </div>
                    </div>
                    <a className="cmap" href="https://maps.app.goo.gl/FCk4gaXCgviPFJMG8" target="_blank" rel="noopener" aria-label="Open Stance Health Whitefield in Google Maps">
                      <img src={asset("maps/whitefield.webp")} alt="Map of the Stance Health Whitefield centre" loading="lazy" style={{objectPosition: "48% 42%"}} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* 10 FAQ */}
          <section className="sec band-dark" id="faq">
            <div className="wrap faq-grid">
              <div className="sec-intro" style={{margin: "0", alignContent: "start"}}>
                <h2 className="section-title">Questions <span>Before You Book?</span></h2>
              </div>
              <div>
                <details open>
                  <summary>When should I consult a physiotherapist?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">Consider consulting a physiotherapist if you experience persistent pain, joint stiffness, restricted range of motion, muscle weakness, recurring injuries or difficulty performing everyday activities. Early assessment can help identify contributing factors and guide appropriate treatment.</div>
                  </div>
                </details>
                <details>
                  <summary>Do I need a doctor’s referral before visiting Stance?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">You can book a physiotherapy assessment directly. If your symptoms indicate a need for further medical investigation or specialist consultation, our team can guide you accordingly.</div>
                  </div>
                </details>
                <details>
                  <summary>What happens during my first physiotherapy session?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">Your first session typically includes a clinical history, musculoskeletal examination, assessment of joint range of motion, muscle strength and functional movement. Depending on your condition, objective strength and movement testing may also be included to help develop your rehabilitation plan.</div>
                  </div>
                </details>
                <details>
                  <summary>How many physiotherapy sessions will I need?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">The number of sessions depends on your diagnosis, symptom severity, functional limitations, treatment response and recovery goals. Your physiotherapist will recommend an individualised treatment plan and review your progress throughout rehabilitation.</div>
                  </div>
                </details>
                <details>
                  <summary>Can physiotherapy help with chronic or recurring pain?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">Yes. Physiotherapy can help manage many chronic musculoskeletal conditions through graded exercise, progressive strengthening, mobility training, functional rehabilitation and education. Treatment is planned around your assessment findings and individual needs.</div>
                  </div>
                </details>
                <details>
                  <summary>Can I visit Stance without knowing my diagnosis?<span className="pm" aria-hidden="true"></span></summary>
                  <div className="faq-a">
                    <div className="para faq-in">Absolutely. You don’t need to know the exact medical name of your condition before booking. Our physiotherapists assess your symptoms, movement patterns and physical capabilities to identify possible contributing factors and recommend the appropriate next steps.</div>
                  </div>
                </details>
              </div>
            </div>
          </section>
          {/* 11 FINAL CTA */}
          <section className="sec final" id="book">
            <div className="wrap">
              <h2 className="section-title">Take the First Step Towards Better Movement.</h2>
              <p className="sub-txt">Understand what’s happening, get expert guidance and take a more informed approach to your recovery.</p>
              <div className="btn-row">
                <a className="btn-primary" href="https://book.stance.health/stance-health">Book Assessment</a>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className="wrap">
            <div style={{display: "grid", gap: ".75rem"}}>
              <img src={asset("stance-logo-white.png")} alt="Stance Health" width="107" height="32" style={{height: "32px", width: "auto"}} />
              <p>Stance Health – Evidence-backed Physiotherapy, Recovery &amp; Performance.</p>
            </div>
            <nav aria-label="Legal">
              <a href="https://www.stance.health/privacy-policy">Privacy Policy</a>
              <a href="https://www.stance.health/terms-and-conditions">Terms &amp; Conditions</a>
            </nav>
          </div>
        </footer>
      <GeneralPhysioBehaviour />
    </div>
  );
}
