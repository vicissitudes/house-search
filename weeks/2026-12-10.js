/* Week of 2026-12-10. Prepared Thursday, Dec 10, 2026 (Pacific).
   The 8 AM PT run was interrupted ~8:33 AM PT and finished late morning from saved work.
   New this week: street-noise and neighborhood adjustments, no-tandem parking rule, near misses (2.5 baths), Dec 10 area rule.
   Open houses (Dec 12–13) from Realtor.com listing data via highrises.com.
   Weights unchanged: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%.
   Leave an unknown field as "". The page shows n/a.
*/
window.HOUSE_WEEKS = window.HOUSE_WEEKS || {};
window.HOUSE_WEEKS["2026-12-10"] = {
  "title": "House Search Digest — Dec 10, 2026",
  "weekLabel": "Thursday, Dec 10, 2026",
  "lede": "Single-family homes for sale in Long Beach, San Pedro, Torrance and Lomita, plus any other home in the search area that meets the criteria.",
  "prepared": "Prepared Thursday, Dec 10, 2026 (Pacific, America/Los_Angeles). The 8 AM PT run was interrupted around 8:33 AM PT after scoring and was finished late morning from its saved work, with Anish's 10:48 AM PT decisions applied. Sources: today's Zillow map extract (196 unique zpids, 18 core ZIPs), Zillow listing pages, totalsocalhomes.com MLS pages, Coldwell Banker CRMLS photos, Redfin ZIP filters (18 core ZIPs plus the 13 Westside / beach / Palos Verdes / Harbor City ZIPs re-searched late morning; 90254 and 90710 blocked), Census geocoder + OSRM + Nominatim, and Realtor.com listing data (via highrises.com) for open houses.",
  "criteriaSummary": "Detached house with a front and back yard; 3+ beds and 3+ full baths (2.5 baths = near miss); ≤ $1,500,000; off-peak drive ≤ 30 min to Hawthorne Civic Center; assigned elementary 7+; modern island kitchen, open plan, natural light preferred; 2-car garage or 1-car + side-by-side spot, no tandem; quiet street.",
  "criteria": [
    "Detached single-family home with a front and back yard. No townhouses, condos, PUDs or attached homes, two-on-a-lot, duplexes, or triplexes.",
    "Beds and baths: 3+ bedrooms and 3+ full baths (a ¾ bath counts). A 2.5-bath home is a near miss, shown separately. ADU exception: main house 3 bd / 2 ba plus a real ADU or in-law suite with a bedroom, bath and own entrance.",
    "List price ≤ $1,500,000.",
    "Off-peak drive to Hawthorne Civic Center (4455 W 126th St) ≤ 30 min. Rush-hour time over 30 min lowers the commute score.",
    "Assigned elementary rated 7+ on GreatSchools (official locator; a guaranteed LAUSD magnet path counts but needs a Choices application).",
    "Modern kitchen with an island, open floor plan and natural light (2001 Carfax Ave is the model). Old bathrooms and dated or traditional interiors count against the interior score.",
    "Parking: a 2-car garage, or a 1-car garage plus a separate side-by-side off-street spot. No tandem setups.",
    "Quiet street: constant car noise counts against a home; occasional plane noise is fine. Ocean views don't matter. Location (LB east of the airport, San Pedro, Torrance near Crenshaw, Lomita near Narbonne) only changes the neighborhood-fit adjustment; no home is dropped for area."
  ],
  "methodNotes": [
    "Off-peak times are OSRM driving times on Census geocoder points. Rush hour is an estimate, not live traffic.",
    "Bath splits come from MLS pages (totalsocalhomes.com) and listing remarks, never Zillow's rounded count. Parking details (garage spaces, Tandem, open spaces) come from the MLS parking fields plus photos where available.",
    "Street noise uses OSRM nearest-road and Nominatim road classes (Overpass was down): fronting a primary/secondary arterial −1.0; about one lot off a major arterial, fronting a collector, or a freeway within ~120 m −0.5. Plane noise near LGB is not deducted.",
    "Schools: carried homes reuse official LBUSD, LAUSD and TUSD results. 634 Quincy Ave is unverified (LBUSD locator needs a browser); 6220 E Los Santos is inferred Gant 9.",
    "Tour feedback (Dec 8) cut interior scores for dated or traditional finishes: 2368 253rd St 5.8 → 5.0, 1911 El Rey Rd 6.5 → 6.0, 1524 W 5th St 5.5 → 5.0, 635 Edith Way 7.6 → 7.1. 211 N Western's old −0.8 space penalty for Western Ave was removed so the new noise rule isn't double-counted.",
    "Area rule (Dec 10): no home is dropped for being outside the preferred areas. The 13 ZIPs skipped this morning were re-searched on Redfin late morning; 90254 and 90710 returned an AWS WAF challenge twice and were covered only by the Dec 5 Zillow extract.",
    "Open houses (Sat Dec 12 – Sun Dec 13) were read Thursday ~11:15 AM PT from Realtor.com listing data via highrises.com, since Zillow pages could not be read for open houses without a browser. More may be posted Friday.",
    "Two phase-1 totals had a float-rounding slip and were corrected by +0.01 (6702 E El Progreso 7.16, 6220 E Los Santos 8.12)."
  ],
  "rankingNote": "New scoring from the Dec 8 tour feedback: busy-street penalties, +0.25 for Long Beach east of the airport, and interior cuts for dated or traditional finishes. 1876 Petaluma Ave is the new #1 (7.78), ahead of 1911 El Rey Rd (7.78, tie broken on kitchen) and 2102 Pattiz Ave (7.73). 354 E Carson St drops #1 → #5 (fronts Carson St) and 211 N Western Ave #3 → #9 (fronts Western Ave). New: 634 Quincy Ave, Long Beach (coming soon, $1,385,000) at #11; 3308 Faust Ave newly qualifies at #14 under the new parking rule. Restored under the Dec 10 area rule: 635 Edith Way (#17) and 1958 Avenida Feliciano, RPV (near miss). Top near miss: 6220 E Los Santos Dr (8.12, 2.5 baths). Removed: 2956 Ladoga (Pending), 3502 Tulane (Contingent per Realtor.com). No price drops on qualifiers. Open Sat Dec 12 – Sun Dec 13: Petaluma (Sat 12–1:30 PM), Carson (Sat & Sun 12–4 PM), Linden (Sat 12–4 PM), Peabody (Sat & Sun 11:30 AM–3 PM), Quincy (Sat & Sun 11 AM–3 PM), Heather (Sat 12:30–3:30, Sun 12–3 PM), 1524 W 5th (Sun 12–3 PM).",
  "radnor": {
    "kicker": "Restored",
    "heading": "Back under the Dec 10 area rule",
    "paragraphs": [
      "635 Edith Way, Long Beach 90807 ($1,199,999) is back at #17 (6.47). It had been dropped this morning only because it was named as a dropped-area example; it is in Long Beach (Crown Pointe). Re-scored with the current rules: gated HOA −0.75, interior 7.6 → 7.1 for its traditional formal rooms, quiet internal street, no neighborhood bonus (west of the airport).",
      "Detached check: the MLS lists it as a Single Family Residence, Total Units 1, on its own 6,514 sf lot, and the remarks describe a detached two-car garage. The MLS also ticks “1 Common Wall,” likely a shared property-line wall in the walled tract; not confirmed from photos. 4000 Marion Way (#16) has the same MLS note.",
      "1958 Avenida Feliciano, Rancho Palos Verdes ($1,450,000) is back as a near miss (NM3, 7.14): upgraded single-level home with a center-island kitchen, Taper Ave 8 (official LAUSD), 23.7 min off-peak, 2-car garage, quiet street. 2 full + 1 half baths.",
      "Re-searched the 13 Westside, beach, Palos Verdes and Harbor City ZIPs: nothing else qualifies (2-bath homes, a duplex, a no-garage short sale, a probate fixer, two RPV homes over the 30-min drive, and 1233 244th St with a GS 6 school)."
    ],
    "links": [
      {
        "label": "635 Edith Way",
        "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
      },
      {
        "label": "1958 Avenida Feliciano",
        "href": "https://www.zillow.com/homedetails/1958-Avenida-Feliciano-Rancho-Palos-Verdes-CA-90275/21347582_zpid/"
      }
    ]
  },
  "otherIntro": "The 7 qualifying homes below the Top 10, sorted by the same weighted total. HOA penalty is −0.75 for a gated HOA. Open house is Sat Dec 12 – Sun Dec 13, or “None.” Notes include the street-noise and parking detail.",
  "otherQualifying": [
    {
      "rank": 11,
      "area": "Long Beach",
      "links": [
        {
          "label": "634 Quincy Ave, Long Beach 90814",
          "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/"
        }
      ],
      "price": "$1,385,000",
      "bedsBaths": "3 bd / 3 full ba (MLS \"3\"",
      "sqft": "1,860",
      "adu": "—",
      "school": "UNVERIFIED — likely Fremont ES 8 (unverified)",
      "offPeak": "28.2",
      "rush": "43–53",
      "score": "7.01",
      "kitchen": "7.5",
      "interior": "8.0",
      "space": "5.8",
      "commuteScore": "4.3",
      "schoolScore": "8",
      "notes": "NEW. Turnkey MCM flip with open peninsula kitchen; long drive; school not yet confirmed. Street: Quincy Ave residential between 6th and 7th; E 7th St arterial roughly 100+ m (approx.). Parking: 2-car garage (MLS Garage Spaces 2; Aug 2026 MLS: detached, single door) — side-by-side UNCONFIRMED. Flag: school unverified; interior from remarks only (1 photo so far); parking side-by-side unconfirmed; off-peak 28.2 close to the 30 cap Open house: Sat & Sun 11 AM–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car detached (side-by-side unconfirmed)",
      "openHouse": "Sat & Sun 11 AM–3 PM",
      "badges": [
        "New",
        "Check"
      ]
    },
    {
      "rank": 12,
      "area": "Long Beach",
      "links": [
        {
          "label": "2425 Heather Ave, Long Beach 90815",
          "href": "https://www.zillow.com/homedetails/2425-Heather-Ave-Long-Beach-CA-90815/21202675_zpid/"
        }
      ],
      "price": "$1,139,000",
      "bedsBaths": "3 bd / 3 full ba",
      "sqft": "2,000",
      "adu": "—",
      "school": "Bixby 8",
      "offPeak": "24.6",
      "rush": "40–50",
      "score": "6.89",
      "kitchen": "6.2",
      "interior": "7.6",
      "space": "6.8",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "notes": "Holds #12. Reimagined MCM with RV parking; kitchen connects to living but no island; near the Diagonal. Adjustments: noise −0.5; nbhd +0.25. Street: Heather Ave residential; Los Coyotes Diagonal ~40 m — one lot off (could back onto it; confirm). Parking: 2-car garage, direct access + driveway + carport + 12×50 RV/boat pad (MLS Parking Total 7). Open house: Sat 12:30–3:30 PM, Sun 12–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 12:30–3:30 PM, Sun 12–3 PM",
      "badges": []
    },
    {
      "rank": 13,
      "area": "Long Beach",
      "links": [
        {
          "label": "2021 Lees Ave, Long Beach 90815",
          "href": "https://www.zillow.com/homedetails/2021-Lees-Ave-Long-Beach-CA-90815/21209387_zpid/"
        }
      ],
      "price": "$1,275,000",
      "bedsBaths": "4 bd / 3 full ba",
      "sqft": "1,878",
      "adu": "—",
      "school": "Tincher K-8 8",
      "offPeak": "25.5",
      "rush": "40–50",
      "score": "6.79",
      "kitchen": "6.8",
      "interior": "7.2",
      "space": "6.4",
      "commuteScore": "5.2",
      "schoolScore": "8",
      "notes": "Holds #13. Vaulted great room with breakfast counter, pool; near Studebaker Rd. Adjustments: noise −0.5; nbhd +0.25. Street: Lees Ave residential; Studebaker Rd (arterial) ~75 m — about one lot off. Parking: Attached 2-car garage + 2-space driveway (MLS Parking Total 4). Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "badges": []
    },
    {
      "rank": 14,
      "area": "Long Beach",
      "links": [
        {
          "label": "3308 Faust Ave, Long Beach 90808",
          "href": "https://www.zillow.com/homedetails/3308-Faust-Ave-Long-Beach-CA-90808/21190951_zpid/"
        }
      ],
      "price": "$1,249,000",
      "bedsBaths": "4 bd / 3 full ba",
      "sqft": "1,553",
      "adu": "—",
      "school": "Henry 7",
      "offPeak": "26.0",
      "rush": "41–51",
      "score": "6.77",
      "kitchen": "5.5",
      "interior": "8.7",
      "space": "5.1",
      "commuteScore": "5.0",
      "schoolScore": "7",
      "notes": "Newly qualifies (was 1-car excluded). Permitted designer remodel (spa-like baths); U-kitchen open to dining, no island; 1-car garage + side pad. Adjustments: nbhd +0.25. Street: Quiet residential (Faust Ave). Parking: 1-car garage + wide side-by-side driveway pad beside it in front of the house (photos) — PASSES new rule with -0.4 space deduction. Flag: Space 5.5 minus 0.4 for 1-car garage + driveway pad Open house: None.",
      "hoaPenalty": "—",
      "garage": "1-car + side-by-side pad",
      "openHouse": "None",
      "badges": [
        "New",
        "Newly qualifies"
      ]
    },
    {
      "rank": 15,
      "area": "San Pedro",
      "links": [
        {
          "label": "1524 W 5th St, San Pedro 90732",
          "href": "https://www.zillow.com/homedetails/1524-W-5th-St-San-Pedro-CA-90732/21351518_zpid/"
        }
      ],
      "price": "$1,250,000",
      "bedsBaths": "3 bd / 3 full ba",
      "sqft": "2,376",
      "adu": "—",
      "school": "7th Street Arts Magnet via guaranteed LAUSD path 9",
      "offPeak": "24.4",
      "rush": "39–49",
      "score": "6.70",
      "kitchen": "4.0",
      "interior": "5.0",
      "space": "7.9",
      "commuteScore": "5.6",
      "schoolScore": "9",
      "notes": "Holds #15. Ocean peek and 3 full baths; compact U-kitchen, finish only partly verified. Street: W 5th St residential; Western Ave ~100 m (noted). Parking: Attached 2-car garage, direct access, single door + driveway (MLS). Flag: Interior cut 5.5→5.0 (red flag per April Ct feedback: compact U-kitchen, only partly updated); hillside yard unverified Open house: Sun 12–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sun 12–3 PM",
      "badges": []
    },
    {
      "rank": 16,
      "area": "Long Beach",
      "links": [
        {
          "label": "4000 Marion Way, Long Beach 90807",
          "href": "https://www.zillow.com/homedetails/4000-Marion-Way-Long-Beach-CA-90807/21161858_zpid/"
        }
      ],
      "price": "$1,265,000",
      "bedsBaths": "3 bd / 3 full ba",
      "sqft": "2,491",
      "adu": "—",
      "school": "Los Cerritos 8",
      "offPeak": "22.3",
      "rush": "35–45",
      "score": "6.47",
      "kitchen": "4.5",
      "interior": "6.7",
      "space": "8.3",
      "commuteScore": "6.5",
      "schoolScore": "8",
      "notes": "Up from #17. Gated Crown Pointe (-0.75); dark U-kitchen, no island; big sf with pool. Street: Cul-de-sac inside gated community (Marion Way). Parking: 2-car garage (MLS Garage Spaces 2). Flag: MLS \"Common Walls: 1 Common Wall\" — confirm it is fully detached (Dec 8 rule bars PUD-attached) Open house: not checked.",
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 17,
      "area": "Long Beach",
      "links": [
        {
          "label": "635 Edith Way, Long Beach 90807",
          "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
        }
      ],
      "price": "$1,199,999",
      "bedsBaths": "3 bd / 3 ba (1 full + 2 ¾)",
      "sqft": "2,478",
      "adu": "—",
      "school": "Los Cerritos 8",
      "offPeak": "22.0",
      "rush": "35–45",
      "score": "6.47",
      "kitchen": "3.5",
      "interior": "7.1",
      "space": "8.7",
      "commuteScore": "6.6",
      "schoolScore": "8",
      "notes": "Down from #16. Big 2,478 sf house with pool in gated Crown Pointe (−0.75); remodeled galley kitchen not open to living. Street: Edith Way residential inside the gated community; nearest other road Avery Pl ~74 m (OSRM nearest). Parking: Detached 2-car garage (remarks; MLS Garage Spaces 2, tandem not listed). Flag: Restored after being dropped for area. MLS \"Common Walls: 1 Common Wall\" but MLS type is Single Family Residence, Total Units 1, own 6,514 sf lot and a detached garage; likely a shared property-line wall, but detached status is not confirmed by photos. Interior cut 7.6→7.1 (formal living, step-down den/wet bar, marble: traditional, per April Ct feedback). Open house: None.",
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "None",
      "badges": [
        "Restored"
      ]
    }
  ],
  "newThisWeek": {
    "intro": "9 zpids in today's Zillow extract were new; one qualifies (634 Quincy Ave). The Redfin cross-check added two new homes, both failing. 6220 E Los Santos Dr is a new near miss.",
    "listings": [
      {
        "links": [
          {
            "label": "634 Quincy Ave, Long Beach 90814",
            "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/"
          }
        ],
        "price": "$1,385,000",
        "listed": "Coming soon; on market Dec 11",
        "result": "Qualifies (#11, 7.01)",
        "note": "Flip of the Aug 2026 $1,020,000 sale. 3 bd / 3 full ba, peninsula kitchen open to living/dining. School unverified (likely Fremont 8); 2-car detached, single door (side-by-side unconfirmed). Open Sat & Sun 11 AM–3 PM."
      },
      {
        "links": [
          {
            "label": "6220 E Los Santos Dr, Long Beach 90815",
            "href": "https://www.zillow.com/homedetails/6220-E-Los-Santos-Dr-Long-Beach-CA-90815/21206599_zpid/"
          }
        ],
        "price": "$1,449,000",
        "listed": "Listed ~Dec 8",
        "result": "Near miss (8.12)",
        "note": "4 bd / 2.5 ba. Island kitchen open to living/dining, full remodel, pool/spa, quiet street, Gant 9 (inferred). Open Sat & Sun 12–4 PM."
      },
      {
        "links": [
          {
            "label": "3728 Radnor Ave, Long Beach 90808",
            "href": "https://www.zillow.com/homedetails/3728-Radnor-Ave-Long-Beach-CA-90808/21186171_zpid/"
          }
        ],
        "price": "$1,349,000",
        "listed": "New",
        "result": "Fails baths",
        "note": "3 bd / 2 ba; wood/granite kitchen."
      },
      {
        "links": [
          {
            "label": "2214 W Wardlow Rd, Long Beach 90810",
            "href": "https://www.zillow.com/homedetails/2214-W-Wardlow-Rd-Long-Beach-CA-90810/21249410_zpid/"
          }
        ],
        "price": "$649,999",
        "listed": "New to extract",
        "result": "Fails type",
        "note": "Gated PUD-type 2,825 sf lot, dated, on Wardlow Rd."
      },
      {
        "links": [
          {
            "label": "410 E 21st St, Long Beach 90806",
            "href": "https://www.zillow.com/homedetails/410-E-21st-St-Long-Beach-CA-90806/21196303_zpid/"
          }
        ],
        "price": "$730,000",
        "listed": "New",
        "result": "Fails type",
        "note": "Duplex."
      },
      {
        "links": [
          {
            "label": "17520 Yukon Ave, Torrance 90504",
            "href": "https://www.zillow.com/homedetails/17520-Yukon-Ave-Torrance-CA-90504/20372960_zpid/"
          }
        ],
        "price": "$849,000",
        "listed": "New",
        "result": "Fails baths",
        "note": "3/2 as-is fixer."
      },
      {
        "links": [
          {
            "label": "3637 Denver Ave, Long Beach 90810",
            "href": "https://www.zillow.com/homedetails/3637-Denver-Ave-Long-Beach-CA-90810/21246156_zpid/"
          }
        ],
        "price": "$695,000",
        "listed": "New",
        "result": "Fails baths",
        "note": "3/2, no ADU."
      },
      {
        "links": [
          {
            "label": "430 W 2nd St, San Pedro 90731",
            "href": "https://www.zillow.com/homedetails/430-W-2nd-St-San-Pedro-CA-90731/21306236_zpid/"
          }
        ],
        "price": "$825,000",
        "listed": "New",
        "result": "Fails baths",
        "note": "3/2, no ADU."
      },
      {
        "links": [
          {
            "label": "20375 Wayne Ave, Torrance 90503",
            "href": "https://www.zillow.com/homedetails/20375-Wayne-Ave-Torrance-CA-90503/21328949_zpid/"
          }
        ],
        "price": "$1,300,000",
        "listed": "New (Redfin-only)",
        "result": "Fails baths",
        "note": "Two ¾ baths only; largely original."
      },
      {
        "links": [
          {
            "label": "3730 W 173rd St, Torrance 90504",
            "href": "https://www.redfin.com/CA/Torrance/3730-W-173rd-St-90504/home/6578802"
          }
        ],
        "price": "$899,000",
        "listed": "New (Redfin-only)",
        "result": "Fails baths",
        "note": "3/2; ADU potential only."
      }
    ],
    "notVetted": "Redfin ZIP pages for 90254 (Hermosa Beach) and 90710 (Harbor City) returned an AWS WAF challenge twice and were not cross-checked this week.",
    "qualifyingIntro": "Homes that newly pass because of this week's rule changes (the parking rule and the Dec 10 area rule).",
    "qualifying": [
      {
        "links": [
          {
            "label": "3308 Faust Ave, Long Beach 90808",
            "href": "https://www.zillow.com/homedetails/3308-Faust-Ave-Long-Beach-CA-90808/21190951_zpid/"
          }
        ],
        "price": "$1,249,000",
        "note": "Parking rule: 1-car garage plus a wide side-by-side driveway pad (photos). Space −0.4. #14 at 6.77."
      },
      {
        "links": [
          {
            "label": "635 Edith Way, Long Beach 90807",
            "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
          }
        ],
        "price": "$1,199,999",
        "note": "Area rule: restored; it is Long Beach (Crown Pointe), not a dropped area. Gated HOA −0.75. #17 at 6.47."
      },
      {
        "links": [
          {
            "label": "1958 Avenida Feliciano, RPV 90275",
            "href": "https://www.zillow.com/homedetails/1958-Avenida-Feliciano-Rancho-Palos-Verdes-CA-90275/21347582_zpid/"
          }
        ],
        "price": "$1,450,000",
        "note": "Area rule: restored as a near miss (NM3, 7.14); 2.5 baths."
      }
    ]
  },
  "priceChanges": [
    {
      "links": [
        {
          "label": "18031 Gramercy Pl, Torrance (near miss)",
          "href": "https://www.zillow.com/homedetails/18031-Gramercy-Pl-Torrance-CA-90504/20376419_zpid/"
        }
      ],
      "from": "$1,050,000",
      "to": "$1,025,000",
      "delta": "−$25,000",
      "when": "Dec 4",
      "note": "Near miss NM2 (2.5 baths)."
    }
  ],
  "priceChangeNote": "No price changes on qualifiers. The toured homes (2056 242nd, 2200 Mantis, 3675 Palo Verde, 954 W 6th, 1929 April Ct) are unchanged in price and status, so they are not re-reported.",
  "statusChanges": [
    {
      "title": "2956 Ladoga Ave, Long Beach 90815 — pending (removed)",
      "body": "$1,025,000. Was #18 (6.24). Zillow listing page shows Pending.",
      "links": [
        {
          "label": "2956 Ladoga Ave",
          "href": "https://www.zillow.com/homedetails/2956-Ladoga-Ave-Long-Beach-CA-90815/21208432_zpid/"
        }
      ]
    },
    {
      "title": "3502 Tulane Ave, Long Beach 90808 — contingent (removed)",
      "body": "$1,150,000. Was #19 (5.95); would have been last at 6.20. Realtor.com shows Contingent (read late Thursday morning); Zillow still showed it active early this morning. Recheck next week.",
      "links": [
        {
          "label": "3502 Tulane Ave",
          "href": "https://www.zillow.com/homedetails/3502-Tulane-Ave-Long-Beach-CA-90808/21188984_zpid/"
        }
      ]
    },
    {
      "title": "731 N Leland Ave, San Pedro 90732 — off market",
      "body": "Was excluded for a 1-car garage. Zillow shows only a Zestimate.",
      "links": [
        {
          "label": "731 N Leland Ave",
          "href": "https://www.zillow.com/homedetails/731-N-Leland-Ave-San-Pedro-CA-90732/21304908_zpid/"
        }
      ]
    },
    {
      "title": "Toured Dec 8: not re-reported",
      "body": "2056 242nd St ($1,450,000), 2200 Mantis Ave ($1,595,000), 3675 Palo Verde Ave ($1,499,000), 954 W 6th St ($1,100,000) and 1929 April Ct ($1,349,000) have no price or status change."
    }
  ],
  "corrections": [
    {
      "title": "Rescored from tour feedback",
      "body": "Interior cuts for dated or traditional finishes: 2368 253rd St 5.8 → 5.0, 1911 El Rey Rd 6.5 → 6.0, 1524 W 5th St 5.5 → 5.0, 635 Edith Way 7.6 → 7.1. 211 N Western Ave space 6.2 → 7.0 (old Western Ave space penalty replaced by the noise rule)."
    },
    {
      "title": "Street-noise and neighborhood adjustments",
      "body": "−1.0: 354 E Carson (Carson St), 211 N Western (Western Ave). −0.5: 1876 Petaluma (I-405 ~100 m), 5103 E Peabody (Clark Ave), 2922 Radnor and 2425 Heather (Los Coyotes Diagonal), 2021 Lees (Studebaker). +0.25 for Long Beach east of the airport; −0.25 for 658 W 7th St, San Pedro."
    },
    {
      "title": "Rounding fixes",
      "body": "6702 E El Progreso 7.15 → 7.16 and 6220 E Los Santos 8.11 → 8.12 (half-up rounding of the weighted sum)."
    }
  ],
  "nearMisses": [
    {
      "kind": "table",
      "title": "Near misses (2.5 baths)",
      "intro": "Each would otherwise qualify and is scored the same way for comparison.",
      "rows": [
        {
          "homes": [
            {
              "label": "6220 E Los Santos Dr, Long Beach 90815",
              "href": "https://www.zillow.com/homedetails/6220-E-Los-Santos-Dr-Long-Beach-CA-90815/21206599_zpid/"
            }
          ],
          "badges": [
            "New"
          ],
          "price": "$1,449,000",
          "school": "Gant (INFERRED: listing says blocks from Gant; neighbor 2001 Carfax, 110 m away, is officially Gant) 9 · 25.7 / 41–51",
          "why": "NM1, score 8.12 (K 8.8 · I 8.3 · S 6.5 · C 5.1 · Sch 9; nbhd +0.25). 4 bd / 2.5 ba (2 full + 1 half, MLS); no ADU (garage office is not an ADU). Generous island open to living/dining, full remodel, pool and spa; only 2.5 baths. Parking: Detached garage 18'7\"×19'6\" (floor plan) beside a 6'10\"×9'7\" office carve-out; MLS Garage Spaces 2 — tight side-by-side. Open house: Sat & Sun 12–4 PM. school inferred, not official"
        },
        {
          "homes": [
            {
              "label": "18031 Gramercy Pl, Torrance 90504",
              "href": "https://www.zillow.com/homedetails/18031-Gramercy-Pl-Torrance-CA-90504/20376419_zpid/"
            }
          ],
          "badges": [],
          "price": "$1,025,000",
          "school": "Arlington (official TUSD, Nov 17) 9 · 9.6 / 15–22",
          "why": "NM2, score 7.30 (K 4.5 · I 7.0 · S 4.8 · C 10.0 · Sch 9). 3 bd / 2.5 ba (2 full + 1 half, MLS); no ADU. Shortest drive in the search and Arlington 9; L-kitchen with no island; small. Parking: 2-car garage, side-facing, multi-door (MLS). Open house: Sat & Sun 1–4 PM."
        },
        {
          "homes": [
            {
              "label": "1958 Avenida Feliciano, Rancho Palos Verdes 90275",
              "href": "https://www.zillow.com/homedetails/1958-Avenida-Feliciano-Rancho-Palos-Verdes-CA-90275/21347582_zpid/"
            }
          ],
          "badges": [
            "Restored"
          ],
          "price": "$1,450,000",
          "school": "Taper Ave (official LAUSD RSI, Nov 28) 8 · 23.7 / 34–44",
          "why": "NM3, score 7.14 (K 7.0 · I 6.5 · S 6.3 · C 6.3 · Sch 8). 3 bd / 2.5 ba (2 full + 1 half, MLS); no ADU. Upgraded single-level home with a center-island kitchen and big private yard, Taper Ave 8; only 2.5 baths and traditional formal layout. Parking: 2-car garage, single door, faces front (MLS Garage Spaces 2; tandem not listed) — side-by-side assumed. Open house: None. Scored from listing remarks + MLS only (photos not reviewed). Traditional detailing (crown molding, coffered/beamed ceilings, formal living and dining)."
        },
        {
          "homes": [
            {
              "label": "658 W 7th St, San Pedro 90731",
              "href": "https://www.zillow.com/homedetails/658-W-7th-St-San-Pedro-CA-90731/2058017609_zpid/"
            }
          ],
          "badges": [],
          "price": "$749,000",
          "school": "Cabrillo Avenue (official LAUSD, Nov 17) 9 · 22.0 / 35–45",
          "why": "NM4, score 7.10 (K 8.0 · I 7.5 · S 6.5 · C 6.6 · Sch 9; noise −0.5; nbhd −0.25). 4 bd / 2.5 ba (2 full + 1 half, MLS); no ADU. Remodeled Craftsman with white island kitchen open to living, very low price; parking unknown, busy-ish street. Parking: PARKING UNCONFIRMED: MLS lists no garage or parking spaces. Open house: not checked. parking unconfirmed; San Pedro less-kid-friendly spot (-0.25); owner-financing offered"
        },
        {
          "homes": [
            {
              "label": "6926 E Peabody St, Long Beach 90808",
              "href": "https://www.zillow.com/homedetails/6926-E-Peabody-St-Long-Beach-CA-90808/21135998_zpid/"
            }
          ],
          "badges": [],
          "price": "$1,215,000",
          "school": "Newcomb Academy (official LBUSD) 10 · 28.3 / 43–53",
          "why": "NM5, score 6.96 (K 5.0 · I 8.0 · S 5.0 · C 4.3 · Sch 10; nbhd +0.25). 3 bd / 1 full + 1 ¾ + 1 half (powder in permitted den) = 2.5; no ADU. Newcomb 10 and a clean modern remodel with outdoor kitchen; galley-style kitchen, long drive. Parking: Finished 2-car garage at the back + long driveway (remarks/photos). Open house: None. off-peak 28.3 close to the cap"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Excluded this week",
      "paragraphs": [
        "Parking: 5451 E Daggett (1-car + tandem driveway), 820 1/2 N Newport (tandem carport), 1857 Lime (no garage), 3675 Palo Verde (toured; tandem and car noise).",
        "2.5 baths, not otherwise strong: 330 Ultimo Ave (~6.33), 1724 Freeport Ter (small-lot HOA tract), 944 W Sepulveda St. 6312 E Eliot St has 2 full + a quarter bath. 5117 E Flagstone St is 3 bd / 2 full ba.",
        "Westside / beach / RPV / Harbor City (re-searched Dec 10): 12209 Havelock (no garage, short sale), 5446 Selmaraine (probate fixer), 11901 Lucile (3/2, 1-car), 18508 Kingsdale (duplex), 4281 Admirable and 21 Sweetbay (over 30 min), 1233 244th St (President Ave 6), 25526 Baycrest Ct (2.5 baths, gated HOA). The rest have 2 baths."
      ]
    }
  ],
  "openQuestions": [
    {
      "question": "Is 6702 E El Progreso's garage tandem?",
      "detail": "The MLS lists “Tandem” among its parking features. If it is tandem with no separate side-by-side spot, it drops out (now #8). Ask the listing agent or check the photos at a showing (no open house posted).",
      "links": [
        {
          "label": "6702 E El Progreso St",
          "href": "https://www.zillow.com/homedetails/6702-E-El-Progreso-St-Long-Beach-CA-90815/21207782_zpid/"
        }
      ]
    },
    {
      "question": "Which school does 634 Quincy Ave get, and is its garage side-by-side?",
      "detail": "Likely Fremont ES (GS 8), unverified; the LBUSD locator needs a browser. The 2-car detached garage has a single door. Open Sat & Sun 11 AM–3 PM.",
      "links": [
        {
          "label": "634 Quincy Ave",
          "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/"
        }
      ]
    },
    {
      "question": "Are the Crown Pointe homes fully detached?",
      "detail": "635 Edith Way and 4000 Marion Way both show “1 Common Wall” in the MLS, though each is a Single Family Residence on its own lot. Confirm at a showing.",
      "links": [
        {
          "label": "635 Edith Way",
          "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
        }
      ]
    }
  ],
  "caveat": {
    "title": "Unverified schools, unconfirmed parking, and two ZIPs not cross-checked",
    "paragraphs": [
      "Schools unverified: 634 Quincy Ave; 6220 E Los Santos is inferred Gant 9. Parking unconfirmed: 6702 E El Progreso (MLS says Tandem), 634 Quincy (single door), 658 W 7th (no garage listed). Other 2-car garages without “Tandem” in the MLS are assumed side-by-side.",
      "Noise deductions come from road geometry, not a site visit (5103 E Peabody could be −1.0). 1958 Avenida Feliciano and 634 Quincy were scored from remarks, not photos.",
      "Redfin blocked 90254 and 90710 (HTTP 202 twice). Open houses come from Realtor.com data; Marion Way and 658 W 7th could not be checked. Rush-hour times are estimates."
    ]
  },
  "weightsNote": "Ranked by a weighted total out of 10: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%. After the weighted sum: gated HOA −0.75; street noise −1.0 (fronting a busy road) or −0.5 (about one lot off); neighborhood fit +0.25 for Long Beach east of the airport (−0.25 for a less kid-friendly San Pedro spot). Homes outside the preferred areas are never dropped; they just get no bonus. Parking: 2-car garage, or 1-car + side-by-side spot (−0.4 space); no tandem. 2.5-bath homes are listed as near misses. Open houses are Sat Dec 12 – Sun Dec 13 from Realtor.com data read Thursday late morning; “None” = none posted yet.",
  "top10": [
    {
      "rank": 1,
      "address": "1876 Petaluma Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/1876-Petaluma-Ave-Long-Beach-CA-90815/21207155_zpid/",
      "price": "$1,439,000",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "2,411 sf · 6,412 sf lot",
      "score": "7.78",
      "kitchen": "8.8",
      "interior": "9.0",
      "space": "7.7",
      "commuteScore": "4.7",
      "schoolScore": "8",
      "school": "Tincher K-8",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "26.7 min off-peak / 42–52 min rush",
      "notes": "Up from #2. Large island + kitchen/family combo on a top-to-bottom renovation; freeway ~100 m away and long rush drive. Adjustments: noise −0.5; nbhd +0.25. Street: ~100 m from I-405 (San Diego Fwy) per OSRM nearest-road; not fronting/backing — freeway noise likely. Parking: 2-car garage, faces front (MLS Garage Spaces 2; tandem not listed) — side-by-side assumed. Open house: Sat 12–1:30 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 12–1:30 PM",
      "badges": []
    },
    {
      "rank": 2,
      "address": "1911 El Rey Rd, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/1911-El-Rey-Rd-San-Pedro-CA-90732/21351410_zpid/",
      "price": "$1,499,000",
      "bedsBaths": "5 bd / 4 ba (two-level, two kitchens)",
      "size": "3,267 sf · 7,496 sf lot",
      "score": "7.78",
      "kitchen": "6.0",
      "interior": "6.0",
      "space": "10.0",
      "commuteScore": "5.4",
      "schoolScore": "9",
      "school": "7th Street Arts Magnet via guaranteed LAUSD path",
      "rating": "9/10",
      "schoolNote": "Choices application",
      "commute": "26.0 min off-peak / 38–48 min rush",
      "notes": "Up from #4. Most space in the set (two-homes-in-one); traditional granite kitchen, no island; magnet needs Choices app. Street: Quiet cul-de-sac (El Rey Rd, OSM residential). Parking: Oversized 2-car garage with direct access + carport + RV parking (remarks; MLS Garage Spaces 2). Flag: Interior cut 6.5→6.0 (red flag from tour feedback: traditional wood/granite kitchen, like rejected April Ct) Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "badges": []
    },
    {
      "rank": 3,
      "address": "2102 Pattiz Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2102-Pattiz-Ave-Long-Beach-CA-90815/21209086_zpid/",
      "price": "$1,224,888",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "1,948 sf · 5,600 sf lot",
      "score": "7.73",
      "kitchen": "8.7",
      "interior": "8.0",
      "space": "6.4",
      "commuteScore": "4.7",
      "schoolScore": "8",
      "school": "Tincher K-8",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "26.9 min off-peak / 42–52 min rush",
      "notes": "Up from #8. Large gathering island open to dining/living; turnkey; quiet street; long rush drive. Adjustments: nbhd +0.25. Street: Quiet interior street (Pattiz Ave, OSM residential). Parking: 2-car garage + RV parking (remarks; MLS Garage Spaces 2, tandem not listed). Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "badges": []
    },
    {
      "rank": 4,
      "address": "2368 253rd St, Lomita 90717",
      "href": "https://www.zillow.com/homedetails/2368-253rd-St-Lomita-CA-90717/21280455_zpid/",
      "price": "$1,295,000",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "2,852 sf · 5,065 sf lot",
      "score": "7.67",
      "kitchen": "6.5",
      "interior": "5.0",
      "space": "9.0",
      "commuteScore": "8.6",
      "schoolScore": "7",
      "school": "Lomita Math/Science/Tech Magnet via guaranteed LAUSD path",
      "rating": "7/10",
      "schoolNote": "Eshelman Ave 5 assigned; Choices application",
      "commute": "17.4 min off-peak / 27–37 min rush",
      "notes": "Up from #5. Big 2,852 sf cul-de-sac 2-story with the shortest drive; granite peninsula; finishes dated like the toured Lomita homes. Street: Cul-de-sac (253rd St); Pennsylvania Ave ~35 m (minor street). Parking: Attached 2-car garage, direct access, single door + 2 open driveway spaces (MLS Parking Total 4). Flag: Interior cut 5.8→5.0 (oak cabinets/tile, similar dated finish to toured 242nd/April Ct). Geocodes west of Narbonne; kept per Anish, no Narbonne bonus. Open house: None (also Thu Dec 10 12–2 PM).",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None (also Thu Dec 10 12–2 PM)",
      "badges": []
    },
    {
      "rank": 5,
      "address": "354 E Carson St, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/354-E-Carson-St-Long-Beach-CA-90807/21161137_zpid/",
      "price": "$1,450,000",
      "bedsBaths": "5 bd / 3.5 ba (3 full + 1 half)",
      "size": "2,205 sf · 7,000 sf lot",
      "score": "7.54",
      "kitchen": "9.3",
      "interior": "8.0",
      "space": "7.6",
      "commuteScore": "6.9",
      "schoolScore": "9",
      "school": "Longfellow",
      "rating": "9/10",
      "schoolNote": "official LBUSD",
      "commute": "21.4 min off-peak / 34–44 min rush",
      "notes": "Down from #1. Waterfall-quartz island open to living, remodeled single-story; drops from #1 because it fronts busy Carson St. Adjustments: noise −1.0. Street: FRONTS Carson St (OSM secondary arterial). Parking: Detached 2-car garage behind a private gated driveway (remarks; MLS Garage Spaces 2). Open house: Sat & Sun 12–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat & Sun 12–4 PM",
      "badges": []
    },
    {
      "rank": 6,
      "address": "4537 Linden Ave, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/4537-Linden-Ave-Long-Beach-CA-90807/21157629_zpid/",
      "price": "$1,199,000",
      "bedsBaths": "3 bd / 3 ba (1 full + 2 ¾)",
      "size": "1,557 sf · 5,163 sf lot",
      "score": "7.32",
      "kitchen": "7.5",
      "interior": "8.8",
      "space": "4.7",
      "commuteScore": "6.4",
      "schoolScore": "8",
      "school": "Los Cerritos",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "22.7 min off-peak / 35–45 min rush",
      "notes": "Up from #10. Peninsula kitchen fully open to family room; full gut reno; small house. Street: Linden Ave residential; Atlantic Ave ~110 m (noted, no deduction). Parking: Detached 2-car garage + additional driveway parking (remarks). Open house: Sat 12–4 PM (also Thu Dec 10 2–5 PM, Fri Dec 11 2–5 PM).",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 12–4 PM (also Thu Dec 10 2–5 PM, Fri Dec 11 2–5 PM)",
      "badges": []
    },
    {
      "rank": 7,
      "address": "5103 E Peabody St, Long Beach 90808",
      "href": "https://www.zillow.com/homedetails/5103-E-Peabody-St-Long-Beach-CA-90808/465670604_zpid/",
      "price": "$1,168,000",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "1,535 sf · 6,351 sf lot",
      "score": "7.27",
      "kitchen": "9.1",
      "interior": "8.2",
      "space": "5.5",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "school": "Carver",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "24.8 min off-peak / 40–50 min rush",
      "notes": "Holds #7. Large white island fully open; full remodel with pool/spa; modest sf; corner on Clark Ave. Adjustments: noise −0.5; nbhd +0.25. Street: Corner lot; side flanks Clark Ave (~7 m; long N–S through street, OSM residential) — judged partial. Parking: 2-car garage, single door, faces front + 3 open spaces (MLS Parking Total 5). Flag: Clark Ave deduction is a judgment call (-0.5, could be -1.0 if Clark carries heavy traffic). Airport-adjacent; plane noise not deducted Open house: Sat & Sun 11:30 AM–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat & Sun 11:30 AM–3 PM",
      "badges": []
    },
    {
      "rank": 8,
      "address": "6702 E El Progreso St, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/6702-E-El-Progreso-St-Long-Beach-CA-90815/21207782_zpid/",
      "price": "$1,495,000",
      "bedsBaths": "main 3 bd / 2 ba + attached 499 sf 1/1 ADU (own entrance/address, kitchen)",
      "size": "1,809 sf + 499 sf ADU · 7,215 sf corner lot",
      "score": "7.16",
      "kitchen": "3.5",
      "interior": "7.8",
      "space": "8.1",
      "commuteScore": "5.1",
      "schoolScore": "8",
      "school": "Emerson Parkside",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "25.7 min off-peak / 41–51 min rush",
      "notes": "Up from #14. Real permitted 2024 ADU; remodeled galley with no island; at the price cap. Adjustments: nbhd +0.25. Street: Corner of El Progreso St / Vuelta Grande Ave (residential); Stearns St ~80 m (noted). Parking: PARKING UNCONFIRMED: MLS Garage Spaces 2 but Parking Features list \"Tandem\" (also Door-Multi, side-facing garage, 2-space driveway). Flag: parking unconfirmed (MLS says Tandem) — would be excluded if the garage is tandem with no separate side-by-side spot Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car (MLS lists Tandem — unconfirmed)",
      "openHouse": "None",
      "badges": [
        "Check"
      ]
    },
    {
      "rank": 9,
      "address": "211 N Western Ave, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/211-N-Western-Ave-San-Pedro-CA-90732/21350738_zpid/",
      "price": "$1,079,000",
      "bedsBaths": "main 3 bd / 2 ba + attached 1/1 suite with own entrance (1 full + 2 ¾ total)",
      "size": "1,635 sf · 7,694 sf lot",
      "score": "7.11",
      "kitchen": "9.5",
      "interior": "8.3",
      "space": "7.0",
      "commuteScore": "6.0",
      "schoolScore": "8",
      "school": "Bandini Street",
      "rating": "8/10",
      "schoolNote": "official LAUSD",
      "commute": "24.0 min off-peak / 36–46 min rush",
      "notes": "Down from #3. Oversized open quartz island + qualifying in-law suite at the lowest price; fronts busy Western Ave. Adjustments: noise −1.0. Street: FRONTS Western Ave (OSM primary arterial). Parking: 2-car garage + 2 open driveway spaces (MLS Parking Total 4). Flag: Old -0.8 Western Ave space penalty removed (space 6.2→7.0) so the new -1.0 noise rule is not double-counted Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "badges": []
    },
    {
      "rank": 10,
      "address": "2922 Radnor Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2922-Radnor-Ave-Long-Beach-CA-90815/21205566_zpid/",
      "price": "$1,295,000",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "1,662 sf · 7,396 sf lot",
      "score": "7.06",
      "kitchen": "5.5",
      "interior": "8.5",
      "space": "5.8",
      "commuteScore": "5.3",
      "schoolScore": "10",
      "school": "Prisk",
      "rating": "10/10",
      "schoolNote": "official LBUSD",
      "commute": "25.2 min off-peak / 40–50 min rush",
      "notes": "Up from #11. Brand-new modern flip, Prisk 10; small peninsula kitchen; near the Diagonal. Adjustments: noise −0.5; nbhd +0.25. Street: Radnor Ave residential; Los Coyotes Diagonal (major arterial) ~60 m — about one lot off. Parking: Attached 2-car garage, direct access (MLS) + new paver driveway. Open house: None.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "badges": []
    }
  ],
  "excludedGarage": {
    "heading": "Excluded: parking",
    "intro": "Parking rule since Dec 8: a 2-car garage, or a 1-car garage plus a separate side-by-side spot. Tandem fails. 3308 Faust Ave now passes (side-by-side pad).",
    "homes": [
      {
        "address": "5451 E Daggett St, Long Beach 90815",
        "href": "https://www.zillow.com/homedetails/5451-E-Daggett-St-Long-Beach-CA-90815/21203274_zpid/",
        "price": "$1,398,000",
        "score": "—",
        "garage": "1-car + tandem driveway",
        "openHouse": "not checked",
        "reason": "Only second spot is the driveway in front of the 1-car garage (tandem)."
      },
      {
        "address": "820 1/2 N Newport Ave, Long Beach 90804",
        "href": "https://www.zillow.com/homedetails/820-1-2-N-Newport-Ave-Long-Beach-CA-90804/447636002_zpid/",
        "price": "$1,095,000",
        "score": "—",
        "garage": "1-car + tandem carport",
        "openHouse": "not checked",
        "reason": "Second spot is a tandem carport; partly a fixer."
      },
      {
        "address": "1857 Lime Ave, Long Beach 90806",
        "href": "https://www.zillow.com/homedetails/1857-Lime-Ave-Long-Beach-CA-90806/21196896_zpid/",
        "price": "$699,000",
        "score": "—",
        "garage": "none",
        "openHouse": "not checked",
        "reason": "No garage (driveway only)."
      }
    ]
  }
};
