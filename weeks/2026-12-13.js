/* Week of 2026-12-13 (off-cycle fresh search). Prepared Sunday, Dec 13, 2026 (Pacific).
   Off-cycle refresh after nine removals. Weights unchanged: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%. */
window.HOUSE_WEEKS = window.HOUSE_WEEKS || {};
window.HOUSE_WEEKS["2026-12-13"] = {
  "title": "House Search Digest — Dec 13, 2026 (fresh search)",
  "weekLabel": "Sunday, Dec 13, 2026 (off-cycle fresh search)",
  "lede": "Single-family homes for sale in Long Beach, San Pedro, Torrance and Lomita, plus any other home in the search area that meets the criteria.",
  "prepared": "Prepared Sunday, Dec 13, 2026 (Pacific, America/Los_Angeles). Off-cycle refresh after Anish removed nine reviewed homes. Sources: Redfin ZIP filter pages and listing pages (38 ZIPs), Zillow listing pages (read-only fetch), Census geocoder + OSRM. Factor scores for unchanged listings carry from Dec 10.",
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
  "rankingNote": "Off-cycle fresh search on Sun Dec 13 after Anish removed nine reviewed homes (Petaluma, El Rey, Pattiz, 253rd, E Carson, 5103 E Peabody, El Progreso, N Western, Radnor). Ten homes qualify. New #1: 24213 Seagrove Ave, Carson (7.73, $1,130,000; school 7 and finishes still to confirm), then new 2835 Alberta St, Torrance (7.52) and 4537 Linden Ave (7.32). Removed for status: 3308 Faust Ave and near miss 6926 E Peabody St (both off market). No price drops on qualifiers. Quincy school now Fremont 8 (GreatSchools via Redfin). Top near miss still 6220 E Los Santos (8.12).",
  "radnor": {
    "kicker": "Off-cycle",
    "heading": "Fresh search after nine removals",
    "paragraphs": [
      "Off-cycle refresh after the nine removals. Two homes new to the search lead (Seagrove, Carson; Alberta, Torrance). Carson and Gardena/Hawthorne ZIPs were added under the never-drop-for-area rule. Scores for unchanged listings carry from Dec 10."
    ],
    "links": []
  },
  "otherIntro": "No qualifiers below the Top 10 this time; only ten homes meet every rule.",
  "otherQualifying": [],
  "newThisWeek": {
    "intro": "Three new qualifiers from today's 38-ZIP Redfin crawl; two Gardena homes need a school check.",
    "listings": [
      {
        "links": [
          {
            "label": "24213 Seagrove Ave, Carson 90745",
            "href": "https://www.redfin.com/CA/Carson/24213-Seagrove-Ave-90745/home/7668296"
          }
        ],
        "price": "$1,130,000",
        "listed": "On Redfin ~59 days (Carson newly searched)",
        "result": "Qualifies (#1, 7.73)",
        "note": "NEW to the search (Carson ZIP added under the area rule; on Redfin ~59 days). Very large 2-story on a cul-de-sac with a short commute; fresh paint and LVP but plain builder-grade finishes, kitchen not shown in photos, school only 7 and unofficial. Street: cul-de-sac (listing); noise not measured. Parking: 2-car garage + long driveway (remarks)."
      },
      {
        "links": [
          {
            "label": "2835 Alberta St, Torrance 90501",
            "href": "https://www.redfin.com/CA/Torrance/2835-Alberta-St-90501/home/7652488"
          }
        ],
        "price": "$1,250,000",
        "listed": "Listed ~Dec 12",
        "result": "Qualifies (#2, 7.52)",
        "note": "NEW (listed ~Dec 12). Short commute and good size; dark-wood/granite peninsula kitchen and \"make it your own\" remarks read traditional, like the rejected April Ct finishes. Street noise not measured. Parking: detached 2-car garage + spacious driveway (remarks)."
      },
      {
        "links": [
          {
            "label": "17537 Sagebrush Way, Carson 90746",
            "href": "https://www.redfin.com/CA/Carson/17537-Sagebrush-Way-90746/home/22711934"
          }
        ],
        "price": "$859,999",
        "listed": "Carson newly searched",
        "result": "Qualifies (#10, 6.00)",
        "note": "NEW to the search (Carson ZIP added). 2003 detached home in gated Dominguez Hills Village (HOA $377, −0.75); oak-cabinet island kitchen reads dated; small lot and yard. Quiet internal street."
      }
    ],
    "notVetted": "School unverified, not ranked: 3132 W 152nd St, Gardena ($1,250,000, 4 bd / 4 ba + guest ADU, pool, 6.9 min drive; El Camino Village, likely Lawndale ESD) and 15213 Daphne Ave, Gardena ($999,000, 3/3; 1-car garage + extended driveway).",
    "qualifyingIntro": "",
    "qualifying": []
  },
  "priceChanges": [],
  "priceChangeNote": "No price changes on any remaining qualifier or near miss since Dec 10.",
  "statusChanges": [
    {
      "title": "3308 Faust Ave, Long Beach 90808 — off market (removed)",
      "body": "Was #14 (6.77) at $1,249,000. Zillow now shows only the off-market record view and it is gone from Redfin's active search; listing withdrawn, expired or went pending without a public status.",
      "links": [
        {
          "label": "3308 Faust Ave",
          "href": "https://www.zillow.com/homedetails/3308-Faust-Ave-Long-Beach-CA-90808/21190951_zpid/"
        }
      ]
    },
    {
      "title": "6926 E Peabody St, Long Beach 90808 — off market (removed)",
      "body": "Was near miss NM5 (6.96) at $1,215,000. Redfin now shows OFF MARKET (MLS PW26076070 last price change Oct 22); Zillow shows the off-market record view.",
      "links": [
        {
          "label": "6926 E Peabody St",
          "href": "https://www.zillow.com/homedetails/6926-E-Peabody-St-Long-Beach-CA-90808/21135998_zpid/"
        }
      ]
    }
  ],
  "corrections": [
    {
      "title": "Removed by Anish (Dec 13)",
      "body": "1876 Petaluma Ave, 1911 El Rey Rd, 2102 Pattiz Ave, 2368 253rd St, 354 E Carson St, 5103 E Peabody St, 6702 E El Progreso St, 211 N Western Ave, 2922 Radnor Ave. Dec 8 toured homes also stay out."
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
          "badges": [],
          "price": "$1,449,000",
          "school": "Gant ES 9 (GreatSchools assigned via Redfin; matches the earlier inference) · 25.7 / 41–51",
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
          "badges": [],
          "price": "$1,450,000",
          "school": "Taper Ave (official LAUSD RSI, Nov 28) 8 · 23.7 / 34–44",
          "why": "NM3, score 7.14 (K 7.0 · I 6.5 · S 6.3 · C 6.3 · Sch 8). 3 bd / 2.5 ba (2 full + 1 half, MLS); no ADU. Upgraded single-level home with a center-island kitchen and big private yard, Taper Ave 8; only 2.5 baths and traditional formal layout. Parking: 2-car garage, single door, faces front (MLS Garage Spaces 2; tandem not listed) — side-by-side assumed. Open house: None. Scored from listing remarks + MLS only (photos not reviewed). Traditional detailing (crown molding, coffered/beamed ceilings, formal living and dining). Note: Redfin/GreatSchools shows Crestwood Street ES 4/10 as assigned; the earlier Taper Ave 8 assignment should be re-verified."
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
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Excluded this week",
      "paragraphs": [
        "Screened out: 27618 S Skylily Way and 27644 S Grandview Way (Ponte Vista gated detached townhomes, tiny lots), 6370 Rahn Ave LB (schools 3/10), 237 W 219th St Carson (needs updating), most Carson/Hawthorne/Torrance 90502 homes (assigned elementary 4–6/10), 3332 Marine Ave (fronts Marine Ave), 22821 Oak Knoll (HOA tract, converted garage)."
      ]
    }
  ],
  "openQuestions": [
    {
      "question": "Are Seagrove and Alberta really zoned 7+?",
      "detail": "GreatSchools “assigned” via Redfin shows Broad Ave 7 and Torrance ES 7. Check LAUSD and TUSD locators before touring.",
      "links": [
        {
          "label": "24213 Seagrove Ave",
          "href": "https://www.redfin.com/CA/Carson/24213-Seagrove-Ave-90745/home/7668296"
        },
        {
          "label": "2835 Alberta St",
          "href": "https://www.redfin.com/CA/Torrance/2835-Alberta-St-90501/home/7652488"
        }
      ]
    },
    {
      "question": "Is 634 Quincy's garage side-by-side?",
      "detail": "Redfin MLS feed: attached garage, 2 spaces, no common walls. Not seen in photos.",
      "links": [
        {
          "label": "634 Quincy Ave",
          "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/"
        }
      ]
    },
    {
      "question": "Are Marion Way and Edith Way fully detached?",
      "detail": "MLS says “1 Common Wall”; Redfin shows no common-wall field. Ask the agent or check at a showing.",
      "links": [
        {
          "label": "4000 Marion Way",
          "href": "https://www.zillow.com/homedetails/4000-Marion-Way-Long-Beach-CA-90807/21161858_zpid/"
        },
        {
          "label": "635 Edith Way",
          "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
        }
      ]
    }
  ],
  "caveat": {
    "title": "Provisional new homes and blocked ZIPs",
    "paragraphs": [
      "Seagrove and Alberta schools need the official LAUSD/TUSD locator; Seagrove kitchen not photographed. 634 Quincy: side-by-side garage not seen. 658 W 7th: no garage listed. Marion Way and Edith Way: MLS “1 Common Wall”. Street noise for the three new homes not measured (no OSRM/Overpass pass). Redfin returned 202 for 90266 and 90293."
    ]
  },
  "weightsNote": "Ranked by a weighted total out of 10: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%. After the weighted sum: gated HOA −0.75; street noise −1.0 (fronting a busy road) or −0.5 (about one lot off); neighborhood fit +0.25 for Long Beach east of the airport (−0.25 for a less kid-friendly San Pedro spot). Homes outside the preferred areas are never dropped; they just get no bonus. Parking: 2-car garage, or 1-car + side-by-side spot (−0.4 space); no tandem. 2.5-bath homes are listed as near misses. Open houses are Sat Dec 12 – Sun Dec 13 from Realtor.com data read Thursday late morning; “None” = none posted yet.",
  "top10": [
    {
      "rank": 1,
      "address": "24213 Seagrove Ave, Carson 90745",
      "href": "https://www.redfin.com/CA/Carson/24213-Seagrove-Ave-90745/home/7668296",
      "price": "$1,130,000",
      "bedsBaths": "7 bd / 4 ba",
      "size": "3,432 sf · 5,028 sf lot",
      "score": "7.73",
      "kitchen": "5.5",
      "interior": "6.5",
      "space": "9.0",
      "commuteScore": "8.4",
      "schoolScore": "7",
      "school": "Broad Avenue ES",
      "rating": "7/10",
      "schoolNote": "GreatSchools \"assigned\" via Redfin; official LAUSD lookup not done",
      "commute": "17.7 min off-peak / 28–38 min rush",
      "notes": "NEW to the search (Carson ZIP added under the area rule; on Redfin ~59 days). Very large 2-story on a cul-de-sac with a short commute; fresh paint and LVP but plain builder-grade finishes, kitchen not shown in photos, school only 7 and unofficial. Street: cul-de-sac (listing); noise not measured. Parking: 2-car garage + long driveway (remarks).",
      "hoaPenalty": "—",
      "garage": "2-car + long driveway",
      "openHouse": "not checked",
      "badges": [
        "New"
      ]
    },
    {
      "rank": 2,
      "address": "2835 Alberta St, Torrance 90501",
      "href": "https://www.redfin.com/CA/Torrance/2835-Alberta-St-90501/home/7652488",
      "price": "$1,250,000",
      "bedsBaths": "4 bd / 3 ba",
      "size": "2,364 sf · 5,003 sf lot",
      "score": "7.52",
      "kitchen": "5.5",
      "interior": "6.0",
      "space": "7.5",
      "commuteScore": "9.7",
      "schoolScore": "7",
      "school": "Torrance ES",
      "rating": "7/10",
      "schoolNote": "GreatSchools \"assigned\" via Redfin; TUSD locator not checked",
      "commute": "15.1 min off-peak / 23–30 min rush",
      "notes": "NEW (listed ~Dec 12). Short commute and good size; dark-wood/granite peninsula kitchen and \"make it your own\" remarks read traditional, like the rejected April Ct finishes. Street noise not measured. Parking: detached 2-car garage + spacious driveway (remarks).",
      "hoaPenalty": "—",
      "garage": "2-car detached + spacious driveway",
      "openHouse": "not checked",
      "badges": [
        "New"
      ]
    },
    {
      "rank": 3,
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
      "notes": "Peninsula kitchen fully open to family room; full gut reno; small house. Street: Linden Ave residential; Atlantic Ave ~110 m (noted, no deduction). Parking: detached 2-car garage + additional driveway parking (remarks).",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 4,
      "address": "634 Quincy Ave, Long Beach 90814",
      "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/",
      "price": "$1,385,000",
      "bedsBaths": "3 bd / 3 full ba (MLS \"3\"",
      "size": "1,860 sf",
      "score": "7.01",
      "kitchen": "7.5",
      "interior": "8.0",
      "space": "5.8",
      "commuteScore": "4.3",
      "schoolScore": "8",
      "school": "Fremont ES",
      "rating": "8/10",
      "schoolNote": "GreatSchools \"assigned\" via Redfin; LBUSD locator not checked",
      "commute": "28.2 min off-peak / 43–53 min rush",
      "notes": "Turnkey MCM flip with open peninsula kitchen; long drive (28.2 min off-peak, close to the cap). School now Fremont ES 8 (GreatSchools assigned per Redfin; LBUSD locator still not checked). Parking: Redfin MLS feed now says attached garage with 2 spaces, no common walls; side-by-side still not seen in photos.",
      "hoaPenalty": "—",
      "garage": "2-car attached (side-by-side not seen)",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 5,
      "address": "2425 Heather Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2425-Heather-Ave-Long-Beach-CA-90815/21202675_zpid/",
      "price": "$1,139,000",
      "bedsBaths": "3 bd / 3 full ba",
      "size": "2,000 sf",
      "score": "6.89",
      "kitchen": "6.2",
      "interior": "7.6",
      "space": "6.8",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "school": "Bixby",
      "rating": "8/10",
      "schoolNote": "see school column",
      "commute": "24.6 min off-peak / 40–50 min rush",
      "notes": "Good East LB pocket; kitchen partly updated; Los Coyotes Diagonal ~40 m (−0.5, could be −1.0 if the lot backs onto it).",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 6,
      "address": "2021 Lees Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2021-Lees-Ave-Long-Beach-CA-90815/21209387_zpid/",
      "price": "$1,275,000",
      "bedsBaths": "4 bd / 3 full ba",
      "size": "1,878 sf",
      "score": "6.79",
      "kitchen": "6.8",
      "interior": "7.2",
      "space": "6.4",
      "commuteScore": "5.2",
      "schoolScore": "8",
      "school": "Tincher K-8",
      "rating": "8/10",
      "schoolNote": "see school column",
      "commute": "25.5 min off-peak / 40–50 min rush",
      "notes": "Similar to Heather with a decent kitchen; Studebaker ~75 m (−0.5).",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 7,
      "address": "1524 W 5th St, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/1524-W-5th-St-San-Pedro-CA-90732/21351518_zpid/",
      "price": "$1,250,000",
      "bedsBaths": "3 bd / 3 full ba",
      "size": "2,376 sf",
      "score": "6.70",
      "kitchen": "4.0",
      "interior": "5.0",
      "space": "7.9",
      "commuteScore": "5.6",
      "schoolScore": "9",
      "school": "7th Street Arts Magnet via guaranteed LAUSD path",
      "rating": "9/10",
      "schoolNote": "see school column",
      "commute": "24.4 min off-peak / 39–49 min rush",
      "notes": "Roomy with Seventh Street 9; compact, partly updated U-kitchen (interior red flag); hillside yard unverified.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 8,
      "address": "4000 Marion Way, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/4000-Marion-Way-Long-Beach-CA-90807/21161858_zpid/",
      "price": "$1,265,000",
      "bedsBaths": "3 bd / 3 full ba",
      "size": "2,491 sf",
      "score": "6.47",
      "kitchen": "4.5",
      "interior": "6.7",
      "space": "8.3",
      "commuteScore": "6.5",
      "schoolScore": "8",
      "school": "Los Cerritos",
      "rating": "8/10",
      "schoolNote": "see school column",
      "commute": "22.3 min off-peak / 35–45 min rush",
      "notes": "Big for the price in gated Crown Pointe (−0.75); MLS \"1 Common Wall\" still unresolved (Redfin does not show a common-wall field).",
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 9,
      "address": "635 Edith Way, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/",
      "price": "$1,199,999",
      "bedsBaths": "3 bd / 3 ba (1 full + 2 ¾)",
      "size": "2,478 sf",
      "score": "6.47",
      "kitchen": "3.5",
      "interior": "7.1",
      "space": "8.7",
      "commuteScore": "6.6",
      "schoolScore": "8",
      "school": "Los Cerritos",
      "rating": "8/10",
      "schoolNote": "see school column",
      "commute": "22.0 min off-peak / 35–45 min rush",
      "notes": "Gated Crown Pointe (−0.75); dated traditional kitchen; detached 2-car garage; MLS \"1 Common Wall\" still unresolved.",
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "not checked",
      "badges": []
    },
    {
      "rank": 10,
      "address": "17537 Sagebrush Way, Carson 90746",
      "href": "https://www.redfin.com/CA/Carson/17537-Sagebrush-Way-90746/home/22711934",
      "price": "$859,999",
      "bedsBaths": "3 bd / 3 ba",
      "size": "1,766 sf · 3,239 sf lot",
      "score": "6.00",
      "kitchen": "5.0",
      "interior": "5.5",
      "space": "5.0",
      "commuteScore": "9.0",
      "schoolScore": "8",
      "school": "Ralph Bunche K-8",
      "rating": "8/10",
      "schoolNote": "GreatSchools \"assigned\" via Redfin; district locator not checked",
      "commute": "16.2 min off-peak / 26–36 min rush",
      "notes": "NEW to the search (Carson ZIP added). 2003 detached home in gated Dominguez Hills Village (HOA $377, −0.75); oak-cabinet island kitchen reads dated; small lot and yard. Quiet internal street.",
      "hoaPenalty": "−0.75",
      "garage": "2-car attached + wide driveway",
      "openHouse": "not checked",
      "badges": [
        "New"
      ]
    }
  ],
  "excludedGarage": {
    "heading": "Excluded: parking",
    "intro": "Parking rule: 2-car garage, or 1-car + separate side-by-side spot; no tandem.",
    "homes": []
  }
};
