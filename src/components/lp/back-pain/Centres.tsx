"use client";

import { useState } from "react";
import { asset } from "./asset";

const BOOKING_URL = "https://book.stance.health/stance-health";

// A–Z
const CENTRES = [
  {
    name: "Hebbal",
    address:
      "4th Floor, Old No 3148, 8 & 491/1, Dasarahalli Main Rd, F Block, Sahakara Nagar, Byatarayanapura, Bangalore, Karnataka 560092",
    map: "maps/hebbal.webp",
    pos: "50% 49%",
  },
  {
    name: "HSR Layout",
    address: "2nd Floor, 1555, 19th Main Rd, Agara, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102",
    map: "maps/hsr-layout.webp",
    pos: "43% 34%",
  },
  {
    name: "Indiranagar",
    address:
      "3rd Floor, Srinivasan Towers, ESI Hospital Road, Defence Colony, Indiranagar, Bengaluru, Karnataka 560038",
    map: "maps/indiranagar.webp",
    pos: "50% 50%",
  },
  {
    name: "JP Nagar",
    address:
      "Ward No.57, 3rd Floor, V.B.R Ruddhi, 558, 9th Cross Rd, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078",
    map: "maps/jp-nagar.webp",
    pos: "50% 50%",
  },
  {
    name: "Koramangala",
    address:
      "Unit No. 22, 2nd floor, 80 Feet Rd, S.T. Bed, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
    map: "maps/koramangala.webp",
    pos: "50% 50%",
  },
  {
    name: "Whitefield",
    address:
      "4th Floor, Kailash Parbat, No. 149, Doddanakundi, 2nd Phase, Hoodi, Whitefield, Bengaluru, Karnataka 560048",
    map: "maps/whitefield.webp",
    pos: "50% 50%",
  },
];

export default function Centres() {
  const [active, setActive] = useState(0);
  const c = CENTRES[active];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Stance Health ${c.name} Bengaluru`,
  )}`;

  return (
    <>
      <div className="tabs rv" role="tablist" aria-label="Centres">
        {CENTRES.map((centre, i) => (
          <button
            key={centre.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }}
          >
            {centre.name}
          </button>
        ))}
      </div>
      {/* Remounts on every switch so the swap animation replays. */}
      <div className="centre fade-swap" key={c.name} role="tabpanel" aria-live="polite">
        <div className="info">
          <h3>Stance Health, {c.name}</h3>
          <p className="addr">{c.address}</p>
          <div className="meta">
            <div className="hours">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <dl>
                <dt>Monday – Saturday</dt>
                <dd>7:00 AM – 8:00 PM</dd>
                <dt>Sunday</dt>
                <dd>7:45 AM – 1:15 PM</dd>
              </dl>
            </div>
            <div className="actions">
              <a className="btn btn-primary" href={BOOKING_URL} data-cta="centre">
                Book My Back Assessment
              </a>
              <a className="btn btn-outline-navy" href={mapsUrl} target="_blank" rel="noopener">
                Get Directions
              </a>
            </div>
          </div>
        </div>
        <a
          className="map has-img"
          href={mapsUrl}
          target="_blank"
          rel="noopener"
          aria-label={`Open ${c.name} in Google Maps`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(c.map)} alt={`Map showing Stance Health ${c.name}`} style={{ objectPosition: c.pos }} />
        </a>
      </div>
    </>
  );
}
