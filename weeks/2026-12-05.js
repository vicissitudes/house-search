/* Week of 2026-12-05. Prepared Saturday morning, Dec 5, 2026 (Pacific).
   Open-house times and the Carfax (Pending) / 85th St (Under contract) status were read from each Zillow listing page in a browser.
   2922 Radnor Ave is Redfin/CRMLS-only this week (Zillow page still shows the June sale), so it links to Redfin.
   Weights unchanged: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%.
   Leave an unknown field as "". The page shows n/a.
*/
window.HOUSE_WEEKS = window.HOUSE_WEEKS || {};
window.HOUSE_WEEKS["2026-12-05"] = {
  "title": "House Search Digest — Dec 5, 2026",
  "weekLabel": "Saturday, Dec 5, 2026",
  "lede": "Single-family homes for sale in the South Bay, Westside, Long Beach, and San Pedro.",
  "prepared": "Prepared Saturday morning, Dec 5, 2026 (Pacific, America/Los_Angeles). Sources: today's Zillow map-area extract (246 unique single-family zpids in the 31 target ZIPs), last week's digest and scores, Zillow listing pages, MLS republishers, a Redfin ZIP cross-check (277 cards; 90274 blocked), LAUSD RSI, and OSRM commutes. Open houses (Dec 5–6) and the status of 2001 Carfax Ave (Pending) and 6320 W 85th St (Under contract) were read Saturday morning from each Zillow listing page in a browser. Factor scores carry over from Nov 28 except 2056 242nd St (rescored from new photos) and the new 2922 Radnor Ave.",
  "criteriaSummary": "Detached house with a front and back yard; 3+ bedrooms and 3+ full baths, or 3+ bedrooms and 2+ baths when a real ADU or in-law suite qualifies; list price ≤ $1,500,000; off-peak drive ≤ 30 min to Hawthorne Civic Center; assigned elementary 7+ on GreatSchools; interior relatively updated; at least a 2-car garage.",
  "criteria": [
    "Detached single-family home with a front and back yard. No townhouses, condos, PUDs or attached homes, two-on-a-lot, duplexes, or triplexes.",
    "Beds and baths: a home without an ADU needs 3+ bedrooms and 3+ full baths. A half bath doesn't count, so 2.5 baths fails unless the home also has a real ADU. A ¾ bath (shower, toilet, sink) counts as a full bath. Zillow rounds 2.5 up to 3, so the full/half split is always confirmed in the remarks.",
    "ADU exception: a home with a real ADU, guest house, granny flat, casita, back unit, or attached in-law suite qualifies if the main house has at least 3 bedrooms and 2 bathrooms, and the extra unit has a bedroom, its own bathroom, and its own entrance. The extra unit does not need a kitchen. An ADU or qualifying suite is a small plus for space when ranking.",
    "List price ≤ $1,500,000.",
    "Off-peak drive to Hawthorne Civic Center (4455 W 126th St) ≤ 30 min. A rush-hour drive over 30 min doesn't exclude a home; it lowers the ranking in proportion to the extra time.",
    "Assigned elementary rated 7+ on GreatSchools (2026). Assignment comes from the official district locator for the address. A guaranteed LAUSD magnet path counts but requires a Choices application. An unverified school doesn't pass.",
    "Interior relatively modern or updated. Older homes are fine. Fixer, “bring your vision,” as-is short-sale, and dated trust listings are flagged out.",
    "At least a 2-car garage. This dealbreaker was added Nov 21. Garage counts come from Zillow (garage_spaces). A 1-car garage, or no garage, fails."
  ],
  "methodNotes": [
    "Off-peak times are from the OSRM public driving router, with Census geocoder points. Rush hour is an estimate, not live traffic: +4–10 min for short surface/405 hops, +10–20 for 9–15 mi trips, and +15–25 for 16–23 mi trips. No live-traffic source was available.",
    "Never trust Zillow's bath count. Search cards and homedetails headers round 2.5 up to 3. Full/half splits were checked in the remarks or on MLS republishers.",
    "LAUSD RSI was run today for 1233 244th St (new; President Ave 6, no magnet note) and 2056 242nd St (control; still the note-387 guaranteed Lomita MST placement). 2922 Radnor Ave reuses its official LBUSD DecisionInsite result (Prisk 10, Nov 17). Carried-over homes reuse their earlier official results.",
    "Commute score starts at 10 for an off-peak drive of 12 minutes or less, then subtracts 0.22 per extra off-peak minute and 0.12 per minute that the midpoint of the rush estimate is past 30. School score is the GreatSchools rating (7 = 7.0 through 10 = 10.0), or the qualifying magnet rating (Lomita MST 7 or 7th Street Arts Magnet 9).",
    "Factor scores for carried-over homes were copied from Nov 28 and totals recomputed with half-up rounding (they match). 2056 242nd St was rescored from 60 new listing photos (kitchen 5.5 → 7.0, interior 6.0 → 5.5). 2922 Radnor Ave was scored from 43 listing photos (kitchen 5.5, interior 8.5) with space, commute and school reused from Nov 21. Near-misses were not scored.",
    "After the weighted sum, a home in a gated HOA loses 0.75 points: 635 Edith Way and 4000 Marion Way (Crown Pointe, $275/mo). 2056 242nd St (Parkside Walk private street, $100/mo) is not penalized; no gate is visible in the photos, but that is unconfirmed.",
    "Status and open houses were read Saturday morning from each qualifying home's Zillow listing page in a browser (the visible Open houses section), with Redfin cross-checked for homes showing none. An earlier read-only fetch had shown 2001 Carfax Ave and 6320 W 85th St active; the browser pages showed Pending and Under contract, and the browser result was used. 2922 Radnor Ave's Zillow page still shows only its June sale, so it is linked to Redfin. Garage-excluded homes' open houses were not checked."
  ],
  "rankingNote": "Off the board: last week's #2 and #7 are gone. 2001 Carfax Ave (#2, 8.27, the kitchen model) now shows Pending on Zillow ($1,495,000) and 6320 W 85th St (#7, 7.74) shows Under contract ($1,499,000). Also removed: 3360 Kallin Ave (#20, CRMLS listing removed Nov 30) and 2916 Charlemagne Ave (#17, off market). New: 2922 Radnor Ave, Long Beach, relisted today at $1,295,000 (Redfin/CRMLS only; Zillow still shows its June sale): #11 at 7.31, Prisk 10, 2-car per MLS. Ranks shift up: Petaluma #2, Western #3, El Rey #4, 253rd #5, April Ct #6, Peabody #7, Pattiz #8; 2056 242nd St (now live, rescored 7.19 → 7.39) and 4537 Linden join the Top 10 at #9 and #10. One price drop: 5103 E Peabody St −$30,000 to $1,168,000 (Dec 3). 7 of the Top 10 have open houses this weekend: Carson (Sat & Sun 11 AM–4 PM), Petaluma (Sun 12–1:30 PM), El Rey (Sun 1:30–4 PM), April Ct (Sat 2–4 PM), Peabody (Sat 1–4 PM, Sun 12–4 PM), 242nd (Sat & Sun 2–4 PM), Linden (Sat & Sun 12–3 PM).",
  "radnor": {
    "kicker": "Removed",
    "heading": "Last week's #2 and #7 are off the board",
    "paragraphs": [
      "2001 Carfax Ave, Long Beach ($1,495,000) had ranked #2 at 8.27 (kitchen 10, interior 9.5, space 6.1, commute 5.2, school 9). Its Zillow listing page now shows Pending.",
      "6320 W 85th St, Westchester ($1,499,000) had ranked #7 at 7.74 (Kentwood 10, shortest drive at 11.6 min). Its Zillow listing page now shows Under contract.",
      "Both were missing from the map extract; their status was read from the Zillow listing pages in a browser Saturday morning. They remain the kitchen-score calibration examples (10 and 3.0). Also removed: 2916 Charlemagne Ave (#17, off market) and 3360 Kallin Ave (#20, listing removed Nov 30)."
    ],
    "links": [
      {
        "label": "2001 Carfax Ave, Long Beach 90815",
        "href": "https://www.zillow.com/homedetails/2001-Carfax-Ave-Long-Beach-CA-90815/21206502_zpid/"
      },
      {
        "label": "6320 W 85th St, Los Angeles 90045",
        "href": "https://www.zillow.com/homedetails/6320-W-85th-St-Los-Angeles-CA-90045/20381325_zpid/"
      },
      {
        "label": "2916 Charlemagne Ave",
        "href": "https://www.zillow.com/homedetails/2916-Charlemagne-Ave-Long-Beach-CA-90815/21201754_zpid/"
      },
      {
        "label": "3360 Kallin Ave",
        "href": "https://www.zillow.com/homedetails/3360-Kallin-Ave-Long-Beach-CA-90808/21140102_zpid/"
      }
    ]
  },
  "otherIntro": "The 9 qualifying homes below the Top 10, sorted by the same weighted total. ADU is “—” when none is listed. HOA penalty is “—” when none applies, and −0.75 for a gated HOA. Garage is shown as 2-car or 3-car. Open house is this weekend (Dec 5–6), or “None.” The line under each score is kitchen, interior, space, commute, and school.",
  "otherQualifying": [
    {
      "rank": 11,
      "area": "Long Beach",
      "links": [
        {
          "label": "2922 Radnor Ave, LB 90815",
          "href": "https://www.redfin.com/CA/Long-Beach/2922-Radnor-Ave-90815/home/7582394"
        },
        {
          "label": "Zillow (stale: June sale)",
          "href": "https://www.zillow.com/homedetails/2922-Radnor-Ave-Long-Beach-CA-90815/21205566_zpid/"
        }
      ],
      "price": "$1,295,000",
      "bedsBaths": "4/3",
      "sqft": "1,662",
      "adu": "—",
      "school": "Prisk 10",
      "offPeak": "25.2",
      "rush": "40–50",
      "score": "7.31",
      "interior": "8.5",
      "space": "5.8",
      "commuteScore": "5.3",
      "schoolScore": "10",
      "notes": "NEW. Brand-new modern flip, Prisk 10, 2-car attached (MLS). L-kitchen with a small peninsula; living room separate. Just misses the Top 10 (0.01 behind Linden). Open house: not on Zillow yet (relisted on CRMLS/Redfin today). Listing link is Redfin (Zillow still shows only the June $895k sale).",
      "badges": [
        "New",
        "Redfin only"
      ],
      "hoaPenalty": "—",
      "garage": "2-car attached (MLS)",
      "openHouse": "Not on Zillow yet",
      "kitchen": "5.5"
    },
    {
      "rank": 12,
      "area": "Long Beach",
      "links": [
        {
          "label": "2425 Heather Ave, LB 90815",
          "href": "https://www.zillow.com/homedetails/2425-Heather-Ave-Long-Beach-CA-90815/21202675_zpid/"
        }
      ],
      "price": "$1,139,000",
      "bedsBaths": "3/3",
      "sqft": "2,000",
      "adu": "—",
      "school": "Bixby 8",
      "offPeak": "24.6",
      "rush": "40–50",
      "score": "7.14",
      "interior": "7.6",
      "space": "6.8",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "notes": "Up from #13. No island, but the kitchen connects to open living/dining. Reimagined mid-century; RV parking. Open Sat 1–4 PM, Sun 12–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 1–4 PM, Sun 12–3 PM",
      "kitchen": "6.2"
    },
    {
      "rank": 13,
      "area": "Long Beach",
      "links": [
        {
          "label": "2021 Lees Ave, LB 90815",
          "href": "https://www.zillow.com/homedetails/2021-Lees-Ave-Long-Beach-CA-90815/21209387_zpid/"
        }
      ],
      "price": "$1,275,000",
      "bedsBaths": "4/3",
      "sqft": "1,878",
      "adu": "—",
      "school": "Tincher 8",
      "offPeak": "25.5",
      "rush": "40–50",
      "score": "7.04",
      "interior": "7.2",
      "space": "6.4",
      "commuteScore": "5.2",
      "schoolScore": "8",
      "notes": "Up from #14. Kitchen opens to a vaulted great room with a breakfast counter (no island); pool. No open house this weekend.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "6.8"
    },
    {
      "rank": 14,
      "area": "Long Beach",
      "links": [
        {
          "label": "6702 E El Progreso St, LB 90815",
          "href": "https://www.zillow.com/homedetails/6702-E-El-Progreso-St-Long-Beach-CA-90815/21207782_zpid/"
        }
      ],
      "price": "$1,495,000",
      "bedsBaths": "main 3/2",
      "sqft": "1,809 listed",
      "adu": "Attached 499 sf 1/1 (2024)",
      "school": "Emerson Parkside 8",
      "offPeak": "25.7",
      "rush": "41–51",
      "score": "6.91",
      "interior": "7.8",
      "space": "8.1",
      "commuteScore": "5.1",
      "schoolScore": "8",
      "notes": "Up from #15. Real permitted 2024 attached ADU; remodeled galley with no island; at the price cap. No open house this weekend.",
      "badges": [
        "ADU rule"
      ],
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "3.5"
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
      "bedsBaths": "3/3",
      "sqft": "2,376",
      "adu": "—",
      "school": "7th St Magnet 9",
      "offPeak": "24.4",
      "rush": "39–49",
      "score": "6.80",
      "interior": "5.5",
      "space": "7.9",
      "commuteScore": "5.6",
      "schoolScore": "9",
      "notes": "Up from #16. Ocean view and 3 full baths; compact U-kitchen with no island; yard and finish only partly verified. Open Sat 12–3 PM.",
      "badges": [
        "Choices"
      ],
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 12–3 PM",
      "kitchen": "4.0"
    },
    {
      "rank": 16,
      "area": "Long Beach",
      "links": [
        {
          "label": "635 Edith Way, LB 90807",
          "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/"
        }
      ],
      "price": "$1,199,999",
      "bedsBaths": "3/3",
      "sqft": "2,478",
      "adu": "—",
      "school": "Los Cerritos 8",
      "offPeak": "22.0",
      "rush": "35–45",
      "score": "6.57",
      "interior": "7.6",
      "space": "8.7",
      "commuteScore": "6.6",
      "schoolScore": "8",
      "notes": "Up from #18. Gated Crown Pointe HOA (−0.75); remodeled galley not open to living; big 2,478 sf with a pool. No open house this weekend.",
      "badges": [
        "HOA"
      ],
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "3.5"
    },
    {
      "rank": 17,
      "area": "Long Beach",
      "links": [
        {
          "label": "4000 Marion Way, LB 90807",
          "href": "https://www.zillow.com/homedetails/4000-Marion-Way-Long-Beach-CA-90807/21161858_zpid/"
        }
      ],
      "price": "$1,265,000",
      "bedsBaths": "3/3",
      "sqft": "2,491",
      "adu": "—",
      "school": "Los Cerritos 8",
      "offPeak": "22.3",
      "rush": "35–45",
      "score": "6.47",
      "interior": "6.7",
      "space": "8.3",
      "commuteScore": "6.5",
      "schoolScore": "8",
      "notes": "Up from #19. Gated Crown Pointe HOA (−0.75); dark-cabinet U-kitchen with breakfast area, no island. No open house this weekend.",
      "badges": [
        "HOA"
      ],
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "4.5"
    },
    {
      "rank": 18,
      "area": "Long Beach",
      "links": [
        {
          "label": "2956 Ladoga Ave, LB 90815",
          "href": "https://www.zillow.com/homedetails/2956-Ladoga-Ave-Long-Beach-CA-90815/21208432_zpid/"
        }
      ],
      "price": "$1,025,000",
      "bedsBaths": "3/3",
      "sqft": "1,648",
      "adu": "—",
      "school": "Emerson Parkside 8",
      "offPeak": "26.1",
      "rush": "41–51",
      "score": "6.24",
      "interior": "7.2",
      "space": "6.0",
      "commuteScore": "5.0",
      "schoolScore": "8",
      "notes": "Up from #21. Closed U-galley (no island); AC, pool; lowest price among qualifiers. Open Sat 2–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 2–4 PM",
      "kitchen": "3.5"
    },
    {
      "rank": 19,
      "area": "Long Beach",
      "links": [
        {
          "label": "3502 Tulane Ave, LB 90808",
          "href": "https://www.zillow.com/homedetails/3502-Tulane-Ave-Long-Beach-CA-90808/21188984_zpid/"
        }
      ],
      "price": "$1,150,000",
      "bedsBaths": "3/3",
      "sqft": "1,746",
      "adu": "—",
      "school": "Burcham 8",
      "offPeak": "25.1",
      "rush": "40–50",
      "score": "5.95",
      "interior": "6.2",
      "space": "5.8",
      "commuteScore": "5.3",
      "schoolScore": "8",
      "notes": "Up from #22. Closed galley (no island), only moderately updated. No open house this weekend.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "3.0"
    }
  ],
  "newThisWeek": {
    "intro": "26 zpids in today's Zillow extract were not in last week's; all were screened and none qualifies. The Redfin cross-check found one new qualifier, 2922 Radnor Ave. The closest new miss is 1233 244th St (school 6).",
    "listings": [
      {
        "links": [
          {
            "label": "2922 Radnor Ave, Long Beach 90815",
            "href": "https://www.redfin.com/CA/Long-Beach/2922-Radnor-Ave-90815/home/7582394"
          }
        ],
        "price": "$1,295,000",
        "listed": "Relisted Dec 5 (Redfin/CRMLS)",
        "result": "Qualifies (#11, 7.31)",
        "note": "4 bd / 3 full ba, 2-car attached (MLS), Prisk 10. Brand-new modern flip; L-kitchen with a small peninsula. Zillow still shows the June sale; open house not on Zillow yet."
      },
      {
        "links": [
          {
            "label": "1233 244th St, Harbor City 90710",
            "href": "https://www.zillow.com/homedetails/1233-244th-St-Harbor-City-CA-90710/21289820_zpid/"
          }
        ],
        "price": "$1,059,000",
        "listed": "Back on market Dec 3",
        "result": "Near-miss",
        "note": "President Avenue Elementary 6 (official LAUSD RSI, no magnet note). Otherwise passes: 3 full baths, 2-car attached, remodeled."
      },
      {
        "links": [
          {
            "label": "12209 Havelock Ave, Los Angeles 90230",
            "href": "https://www.zillow.com/homedetails/12209-Havelock-Ave-Los-Angeles-CA-90230/20440942_zpid/"
          }
        ],
        "price": "$1,495,000",
        "listed": "",
        "result": "Near-miss",
        "note": "No garage (gated driveway per MLS); short sale / As-Is. 4 full baths."
      },
      {
        "links": [
          {
            "label": "5446 Selmaraine Dr, Culver City 90230",
            "href": "https://www.zillow.com/homedetails/5446-Selmaraine-Dr-Culver-City-CA-90230/20439434_zpid/"
          }
        ],
        "price": "$1,450,000 (↓ $245k Dec 1)",
        "listed": "",
        "result": "Near-miss",
        "note": "5/4 but probate \"reimagine, restore\" fixer."
      },
      {
        "links": [
          {
            "label": "2275 W 25th St Space 142, San Pedro 90732",
            "href": "https://www.zillow.com/homedetails/2275-W-25th-St-Space-142-San-Pedro-CA-90732/466851106_zpid/"
          }
        ],
        "price": "$1,295,000",
        "listed": "",
        "result": "Near-miss",
        "note": "Manufactured home in the Palos Verdes Shores 55+ park (space, no lot)."
      },
      {
        "links": [
          {
            "label": "7515 McConnell Ave, Los Angeles 90045",
            "href": "https://www.zillow.com/homedetails/7515-McConnell-Ave-Los-Angeles-CA-90045/20383199_zpid/"
          }
        ],
        "price": "$1,495,000",
        "listed": "",
        "result": "Near-miss",
        "note": "4/2; detached backyard bonus room has no bed/bath, so it isn't an ADU."
      }
    ],
    "notVetted": "Not vetted: Redfin results for 90274 (Palos Verdes Estates; WAF block). 6479 Brayton Ave (Redfin-only) remarks are still unread.",
    "qualifyingIntro": "2056 242nd St was already a qualifier (coming soon last week). It is now live with photos and rises from #12 to #9.",
    "qualifying": [
      {
        "links": [
          {
            "label": "2056 242nd St, Lomita 90717",
            "href": "https://www.zillow.com/homedetails/2056-242nd-St-Lomita-CA-90717/60325449_zpid/"
          }
        ],
        "price": "$1,450,000",
        "note": "Now live (MLS PV26238167). Granite island open to the family room; original 2001 finishes. Kitchen 5.5 → 7.0, interior 6.0 → 5.5, total 7.19 → 7.39. Open Sat & Sun 2–4 PM."
      }
    ]
  },
  "priceChanges": [
    {
      "links": [
        {
          "label": "5103 E Peabody St, Long Beach",
          "href": "https://www.zillow.com/homedetails/5103-E-Peabody-St-Long-Beach-CA-90808/465670604_zpid/"
        }
      ],
      "from": "$1,198,000",
      "to": "$1,168,000",
      "delta": "−$30,000",
      "when": "Dec 3",
      "note": "Qualifier (#7, 7.52). Space not rescored for a 2.5% drop."
    },
    {
      "links": [
        {
          "label": "261 Wisconsin Ave, Long Beach",
          "href": "https://www.zillow.com/homedetails/261-Wisconsin-Ave-Long-Beach-CA-90803/21229583_zpid/"
        }
      ],
      "from": "$1,380,000",
      "to": "$1,295,000",
      "delta": "−$85,000",
      "when": "Dec 3",
      "note": "Does not qualify: 4/2."
    },
    {
      "links": [
        {
          "label": "3353 W 168th St, Torrance",
          "href": "https://www.zillow.com/homedetails/3353-W-168th-St-Torrance-CA-90504/20373542_zpid/"
        }
      ],
      "from": "$1,299,000",
      "to": "$1,249,000",
      "delta": "−$50,000",
      "when": "Dec 1",
      "note": "Does not qualify: 4/2."
    },
    {
      "links": [
        {
          "label": "1810 S Leland St, San Pedro",
          "href": "https://www.zillow.com/homedetails/1810-S-Leland-St-San-Pedro-CA-90731/21311678_zpid/"
        }
      ],
      "from": "$1,129,000",
      "to": "$1,095,000",
      "delta": "−$34,000",
      "when": "Dec 2",
      "note": "Does not qualify: school 6."
    },
    {
      "links": [
        {
          "label": "3716 Nipomo Ave, Long Beach",
          "href": "https://www.zillow.com/homedetails/3716-Nipomo-Ave-Long-Beach-CA-90808/21137059_zpid/"
        }
      ],
      "from": "$1,329,000",
      "to": "$1,299,000",
      "delta": "−$30,000",
      "when": "Dec 3",
      "note": "Does not qualify: 3/2."
    },
    {
      "links": [
        {
          "label": "18031 Gramercy Pl, Torrance",
          "href": "https://www.zillow.com/homedetails/18031-Gramercy-Pl-Torrance-CA-90504/20376419_zpid/"
        }
      ],
      "from": "$1,050,000",
      "to": "$1,025,000",
      "delta": "−$25,000",
      "when": "Dec 4",
      "note": "Does not qualify: 2.5 baths."
    }
  ],
  "priceChangeNote": "One qualifier dropped: 5103 E Peabody St (−$30,000). Every other carried-over qualifier and garage-excluded home has the same list price as Nov 28. The other drops are on target-ZIP homes that do not qualify.",
  "statusChanges": [
    {
      "title": "2001 Carfax Ave, Long Beach 90815 — pending (removed)",
      "body": "$1,495,000. Was #2 last week (8.27) and the kitchen model (10). Missing from the map extract; its Zillow listing page, read in a browser Saturday morning, shows Pending. Removed.",
      "links": [
        {
          "label": "2001 Carfax Ave, Long Beach 90815",
          "href": "https://www.zillow.com/homedetails/2001-Carfax-Ave-Long-Beach-CA-90815/21206502_zpid/"
        }
      ]
    },
    {
      "title": "6320 W 85th St, Los Angeles (Westchester) 90045 — under contract (removed)",
      "body": "$1,499,000. Was #7 last week (7.74): Kentwood 10 and the shortest drive. Missing from the map extract; its Zillow listing page, read in a browser Saturday morning, shows Under contract. Removed.",
      "links": [
        {
          "label": "6320 W 85th St, Los Angeles (Westchester) 90045",
          "href": "https://www.zillow.com/homedetails/6320-W-85th-St-Los-Angeles-CA-90045/20381325_zpid/"
        }
      ]
    },
    {
      "title": "2916 Charlemagne Ave, Long Beach 90815 — off market (removed)",
      "body": "$1,247,000. Was #17 (6.78). Not in the extract; Zillow shows Off market (confirmed Saturday morning). Withdrawn vs. sold is unconfirmed.",
      "links": [
        {
          "label": "2916 Charlemagne Ave, Long Beach 90815",
          "href": "https://www.zillow.com/homedetails/2916-Charlemagne-Ave-Long-Beach-CA-90815/21201754_zpid/"
        }
      ]
    },
    {
      "title": "3360 Kallin Ave, Long Beach 90808 — off market (removed)",
      "body": "$1,500,000. Was #20 (6.26). Homefinder's CRMLS history shows the listing removed Nov 30; Zillow shows only a Zestimate.",
      "links": [
        {
          "label": "3360 Kallin Ave, Long Beach 90808",
          "href": "https://www.zillow.com/homedetails/3360-Kallin-Ave-Long-Beach-CA-90808/21140102_zpid/"
        }
      ]
    },
    {
      "title": "2056 242nd St, Lomita 90717 — now live",
      "body": "$1,450,000. Was coming soon. Now active (MLS PV26238167) at the same price with 60 photos. Rescored 7.19 → 7.39; up from #12 to #9.",
      "links": [
        {
          "label": "2056 242nd St, Lomita 90717",
          "href": "https://www.zillow.com/homedetails/2056-242nd-St-Lomita-CA-90717/60325449_zpid/"
        }
      ]
    }
  ],
  "corrections": [
    {
      "title": "2056 242nd St rescored from new photos",
      "body": "60 listing photos show a granite island with seating open to the family room (kitchen 5.5 → 7.0) and original 2001 cherry cabinets, cultured-marble baths and carpet (interior 6.0 → 5.5). Total 7.19 → 7.39. No gate visible at Parkside Walk (unconfirmed)."
    },
    {
      "title": "2922 Radnor Ave garage",
      "body": "The Nov 21 'no garage' exclusion came from Zillow's public record. The new MLS listing shows 2 attached spaces with direct access, and the photos show the garage, so it now qualifies."
    },
    {
      "title": "Carfax and 85th St status",
      "body": "A read-only Zillow fetch earlier on Dec 5 showed both active; the listing pages read in a browser Saturday morning show Pending (Carfax) and Under contract (85th St). The browser result is used and both are removed."
    }
  ],
  "nearMisses": [
    {
      "kind": "callout",
      "title": "Closest new near-miss: 1233 244th St",
      "paragraphs": [
        "Would qualify if its official school were 7+.",
        "1233 244th St, Harbor City 90710. $1,059,000, back on market Dec 3. Remodeled 3 bd / 3 full ba, 1,862 sf on three levels, 2-car attached garage, large-island kitchen. Off-peak 18.0 min / rush est. 28–38.",
        "The official LAUSD RSI assigns President Avenue Elementary (GS 6) with no guaranteed Lomita MST note."
      ],
      "links": [
        {
          "label": "1233 244th St, Harbor City 90710",
          "href": "https://www.zillow.com/homedetails/1233-244th-St-Harbor-City-CA-90710/21289820_zpid/"
        }
      ]
    },
    {
      "kind": "table",
      "title": "New near-misses (failed one hard filter)",
      "intro": "New or newly tracked this week. Each fails on school, garage, condition, property type, or a non-ADU bonus room.",
      "rows": [
        {
          "homes": [
            {
              "label": "1233 244th St, Harbor City 90710",
              "href": "https://www.zillow.com/homedetails/1233-244th-St-Harbor-City-CA-90710/21289820_zpid/"
            }
          ],
          "price": "$1,059,000",
          "school": "President Ave 6 (official LAUSD RSI, no magnet note) · 18.0 / 28–38",
          "why": "Fails school. Otherwise passes: 3 full baths, 2-car attached, remodeled."
        },
        {
          "homes": [
            {
              "label": "12209 Havelock Ave, Los Angeles 90230",
              "href": "https://www.zillow.com/homedetails/12209-Havelock-Ave-Los-Angeles-CA-90230/20440942_zpid/"
            }
          ],
          "price": "$1,495,000",
          "school": "not checked",
          "why": "No garage (gated driveway per MLS); short sale / As-Is. 4 full baths."
        },
        {
          "homes": [
            {
              "label": "5446 Selmaraine Dr, Culver City 90230",
              "href": "https://www.zillow.com/homedetails/5446-Selmaraine-Dr-Culver-City-CA-90230/20439434_zpid/"
            }
          ],
          "price": "$1,450,000 (↓ $245k Dec 1)",
          "school": "not checked",
          "why": "5/4 but probate \"reimagine, restore\" fixer."
        },
        {
          "homes": [
            {
              "label": "2275 W 25th St Space 142, San Pedro 90732",
              "href": "https://www.zillow.com/homedetails/2275-W-25th-St-Space-142-San-Pedro-CA-90732/466851106_zpid/"
            }
          ],
          "price": "$1,295,000",
          "school": "not checked",
          "why": "Manufactured home in the Palos Verdes Shores 55+ park (space, no lot)."
        },
        {
          "homes": [
            {
              "label": "7515 McConnell Ave, Los Angeles 90045",
              "href": "https://www.zillow.com/homedetails/7515-McConnell-Ave-Los-Angeles-CA-90045/20383199_zpid/"
            }
          ],
          "price": "$1,495,000",
          "school": "Upper North Kentwood (not checked)",
          "why": "4/2; detached backyard bonus room has no bed/bath, so it isn't an ADU."
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Screened out quickly",
      "paragraphs": [
        "3/2 or 4/2 with no ADU (remarks read on Zillow; garage potential only where noted): 2210 W 34th St (bring your vision; on market Dec 9), 2007 Andreo Ave, 27146 Woodbrook Rd (probate, renovation), 2502 W 181st St, 22026 Anza Ave (bonus room only), 1606 W 219th St, 4730 Highgrove Ave, 28064 Ella Rd (renovation), 378 W O'Farrell St (ADU potential only), 4373 Keever Ave (bring your vision), 3178 and 3152 Chestnut Ave (ADU potential only), 2370 Montair Ave (1 full + 1 half), 2738 E Madison St, 5117 E Flagstone St, 2840 N Greenbrier Rd, 3941 Falcon Ave, 1841 Bolker Pl. Full list with reasons: w05/excluded.tsv."
      ]
    },
    {
      "kind": "prose",
      "title": "Redfin cross-check and last week's misses",
      "paragraphs": [
        "Redfin cross-check: 16 cards were not in today's Zillow extract. Besides 2922 Radnor (qualifies) and 311 E Cummings (1-car garage), all are known near-misses from earlier weeks: 2298 and 2470 Webster, 1520 W 215th, 7055 Island Village, 6816 Cerritos, 221 N Harbor View, 820 Newport, 6933 Lime, 6651 Coronado, 213 Orleans, 6479 Brayton (remarks still unread), 7871 E Ring, 5449 Fairbrook, 2217 San Francisco (3/1). 90274 was not checked (WAF block).",
        "Last week's closest miss, 2237 W 231st St, Torrance, is still active at $1,499,000 (Howard Wood 5, unofficial). 6312 E Eliot St is still active at $1,429,000 (fails baths)."
      ]
    }
  ],
  "openQuestions": [
    {
      "question": "Is Parkside Walk (2056 242nd St) gated?",
      "detail": "No gate is visible in the 60 listing photos, so it is kept with no penalty. A gate would mean −0.75 (7.39 → 6.64) and it would fall out of the Top 10. Ask at the open house (Sat & Sun 2–4 PM).",
      "links": [
        {
          "label": "2056 242nd St",
          "href": "https://www.zillow.com/homedetails/2056-242nd-St-Lomita-CA-90717/60325449_zpid/"
        }
      ]
    },
    {
      "question": "When will 2922 Radnor Ave show up on Zillow?",
      "detail": "Relisted on CRMLS/Redfin Dec 5; Zillow still shows only the June $895k sale and an old no-garage record. Check again next week for open houses.",
      "links": [
        {
          "label": "2922 Radnor Ave (Redfin)",
          "href": "https://www.redfin.com/CA/Long-Beach/2922-Radnor-Ave-90815/home/7582394"
        }
      ]
    },
    {
      "question": "Was 2916 Charlemagne Ave withdrawn or sold?",
      "detail": "Zillow shows Off market; Coldwell Banker still shows a stale Active. Recheck only if the user still cares.",
      "links": [
        {
          "label": "2916 Charlemagne Ave",
          "href": "https://www.zillow.com/homedetails/2916-Charlemagne-Ave-Long-Beach-CA-90815/21201754_zpid/"
        }
      ]
    }
  ],
  "caveat": {
    "title": "Rush-hour times are estimates and one ZIP was not cross-checked",
    "paragraphs": [
      "Rush-hour drive times are estimates (no live-traffic source); off-peak times are OSRM.",
      "Redfin's search for 90274 (Palos Verdes Estates) stayed behind an AWS WAF challenge and was not checked; nothing was done to get around it.",
      "Long Beach school results for carried-over homes are earlier official LBUSD results. 2922 Radnor Ave's Prisk 10 is the official LBUSD DecisionInsite result from Nov 17."
    ]
  },
  "weightsNote": "Scores are 0–10. The total weights kitchen 20%, interior 20%, space 25%, commute 20%, and school 20% (unchanged since Nov 21). Kitchen is the island and open kitchen/living layout; 2001 Carfax Ave is the model (10) and 6320 W 85th St is the lower example (3.0); both are now off the market but remain the calibration references. Interior is everything else about how modern and updated the home is. A home in a gated HOA then loses 0.75 points: 635 Edith Way and 4000 Marion Way (Crown Pointe, $275/mo). 2056 242nd St ($100/mo private street, gate not confirmed) is not penalized. The 2-car garage rule is a hard filter, not part of the score. When two totals match, the higher kitchen score ranks first, then the higher interior score, then the lower list price.",
  "top10": [
    {
      "rank": 1,
      "address": "354 E Carson St, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/354-E-Carson-St-Long-Beach-CA-90807/21161137_zpid/",
      "price": "$1,450,000",
      "bedsBaths": "5 bd / 3.5 ba (3 full)",
      "size": "2,205 sf · 7,000 sf lot",
      "score": "8.54",
      "interior": "8.0",
      "space": "7.6",
      "commuteScore": "6.9",
      "schoolScore": "9",
      "school": "Longfellow",
      "rating": "9/10",
      "schoolNote": "official LBUSD",
      "commute": "21.4 min off-peak / 34–44 min rush",
      "notes": "Holds #1. Large waterfall-quartz island open to the living room in a remodeled 1925 single-story on a 7,000 sf lot; one of the better Long Beach commutes. Open Sat 11 AM–4 PM, Sun 11 AM–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 11 AM–4 PM, Sun 11 AM–4 PM",
      "kitchen": "9.3"
    },
    {
      "rank": 2,
      "address": "1876 Petaluma Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/1876-Petaluma-Ave-Long-Beach-CA-90815/21207155_zpid/",
      "price": "$1,439,000",
      "bedsBaths": "4 bd / 3 ba",
      "size": "2,411 sf · 6,412 sf lot",
      "score": "8.03",
      "interior": "9.0",
      "space": "7.7",
      "commuteScore": "4.7",
      "schoolScore": "8",
      "school": "Tincher",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "26.7 min off-peak / 42–52 min rush",
      "notes": "Up from #3. Large island and a kitchen/family-room combo on a top-to-bottom renovation, 2,411 sf; long rush-hour drive. Open Sun 12–1:30 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sun 12–1:30 PM",
      "kitchen": "8.8"
    },
    {
      "rank": 3,
      "address": "211 N Western Ave, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/211-N-Western-Ave-San-Pedro-CA-90732/21350738_zpid/",
      "price": "$1,079,000",
      "bedsBaths": "main 3 bd / 2 ba + attached 1/1 in-law suite (own entrance)",
      "size": "1,635 sf listed · 7,694 sf lot",
      "score": "7.91",
      "interior": "8.3",
      "space": "6.2",
      "commuteScore": "6.0",
      "schoolScore": "8",
      "school": "Bandini Street",
      "rating": "8/10",
      "schoolNote": "official LAUSD, grades 1–5",
      "commute": "24.0 min off-peak / 36–46 min rush",
      "notes": "Up from #4. Oversized quartz island fully open, plus a qualifying 1/1 in-law suite; lowest price in the Top 10. Busy Western Ave already docked in space. No open house this weekend.",
      "hoaPenalty": "—",
      "badges": [
        "ADU rule"
      ],
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "9.5"
    },
    {
      "rank": 4,
      "address": "1911 El Rey Rd, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/1911-El-Rey-Rd-San-Pedro-CA-90732/21351410_zpid/",
      "price": "$1,499,000",
      "bedsBaths": "5 bd / 4 ba",
      "size": "3,267 sf · 7,496 sf lot",
      "score": "7.88",
      "interior": "6.5",
      "space": "10.0",
      "commuteScore": "5.4",
      "schoolScore": "9",
      "school": "7th Street Arts Magnet",
      "rating": "9/10",
      "schoolNote": "guaranteed magnet, Choices application",
      "commute": "26.0 min off-peak / 38–48 min rush",
      "notes": "Up from #5. Most living space in the set (3,267 sf); traditional granite kitchen with no island. 7th St Magnet 9 needs a Choices application. Open Sun 1:30–4 PM.",
      "hoaPenalty": "—",
      "badges": [
        "Choices"
      ],
      "garage": "2-car",
      "openHouse": "Sun 1:30–4 PM",
      "kitchen": "6.0"
    },
    {
      "rank": 5,
      "address": "2368 253rd St, Lomita 90717",
      "href": "https://www.zillow.com/homedetails/2368-253rd-St-Lomita-CA-90717/21280455_zpid/",
      "price": "$1,295,000",
      "bedsBaths": "4 bd / 3 full ba (MLS)",
      "size": "2,852 sf · 5,066 sf lot",
      "score": "7.83",
      "interior": "5.8",
      "space": "9.0",
      "commuteScore": "8.6",
      "schoolScore": "7",
      "school": "Lomita MST Magnet",
      "rating": "7/10",
      "schoolNote": "Eshelman Ave 5 assigned; guaranteed magnet, Choices application; LAUSD RSI today",
      "commute": "17.4 min off-peak / 27–37 min rush",
      "notes": "Up from #6. Big 2,852 sf cul-de-sac two-story with a short drive; granite peninsula open to dining; updated, not modern. Magnet needs a Choices application. No open house this weekend.",
      "hoaPenalty": "—",
      "badges": [
        "Choices"
      ],
      "garage": "2-car attached",
      "openHouse": "None",
      "kitchen": "6.5"
    },
    {
      "rank": 6,
      "address": "1929 April Ct, Lomita 90717",
      "href": "https://www.zillow.com/homedetails/1929-April-Ct-Lomita-CA-90717/21279743_zpid/",
      "price": "$1,349,000",
      "bedsBaths": "4 bd / 3 ba",
      "size": "2,130 sf · 7,038 sf lot",
      "score": "7.58",
      "interior": "6.8",
      "space": "7.2",
      "commuteScore": "8.6",
      "schoolScore": "7",
      "school": "Lomita MST Magnet",
      "rating": "7/10",
      "schoolNote": "guaranteed magnet, Choices application",
      "commute": "17.3 min off-peak / 27–37 min rush",
      "notes": "Up from #8. Breakfast counter through a wide opening; cul-de-sac, spa; the only 3-car garage. Short drive; magnet needs a Choices application. Open Sat 2–4 PM.",
      "hoaPenalty": "—",
      "badges": [
        "Choices"
      ],
      "garage": "3-car",
      "openHouse": "Sat 2–4 PM",
      "kitchen": "6.5"
    },
    {
      "rank": 7,
      "address": "5103 E Peabody St, Long Beach 90808",
      "href": "https://www.zillow.com/homedetails/5103-E-Peabody-St-Long-Beach-CA-90808/465670604_zpid/",
      "price": "$1,168,000",
      "bedsBaths": "4 bd / 3 ba",
      "size": "1,535 sf · 6,351 sf lot",
      "score": "7.52",
      "interior": "8.2",
      "space": "5.5",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "school": "Carver",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "24.8 min off-peak / 40–50 min rush",
      "notes": "Up from #9. Large white island fully open to the living room, full remodel with pool and spa; modest 1,535 sf. Open Sat 1–4 PM, Sun 12–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 1–4 PM, Sun 12–4 PM",
      "kitchen": "9.1"
    },
    {
      "rank": 8,
      "address": "2102 Pattiz Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2102-Pattiz-Ave-Long-Beach-CA-90815/21209086_zpid/",
      "price": "$1,224,888",
      "bedsBaths": "4 bd / 3 ba",
      "size": "1,948 sf",
      "score": "7.48",
      "interior": "8.0",
      "space": "6.4",
      "commuteScore": "4.7",
      "schoolScore": "8",
      "school": "Tincher",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "26.9 min off-peak / 42–52 min rush",
      "notes": "Up from #10. Large gathering island with seating, turnkey; long rush-hour drive. No open house this weekend.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "None",
      "kitchen": "8.7"
    },
    {
      "rank": 9,
      "address": "2056 242nd St, Lomita 90717",
      "href": "https://www.zillow.com/homedetails/2056-242nd-St-Lomita-CA-90717/60325449_zpid/",
      "price": "$1,450,000",
      "bedsBaths": "4 bd / 3.5 ba (3 full + half; main-level bed + full bath) + loft",
      "size": "2,624 sf · 5,001 sf lot",
      "score": "7.39",
      "interior": "5.5",
      "space": "7.0",
      "commuteScore": "8.7",
      "schoolScore": "7",
      "school": "Lomita MST Magnet",
      "rating": "7/10",
      "schoolNote": "President Ave 6 assigned; guaranteed magnet, Choices application; LAUSD RSI rechecked today",
      "commute": "16.6 min off-peak / 27–37 min rush",
      "notes": "Up from #12. Now live; granite island open to the family room (new photos), loft and main-level bed/bath, short drive; original 2001 finishes. $100/mo private-street HOA (no gate seen). Open Sat 2–4 PM, Sun 2–4 PM.",
      "hoaPenalty": "—",
      "badges": [
        "Choices"
      ],
      "garage": "2-car",
      "openHouse": "Sat 2–4 PM, Sun 2–4 PM",
      "kitchen": "7.0"
    },
    {
      "rank": 10,
      "address": "4537 Linden Ave, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/4537-Linden-Ave-Long-Beach-CA-90807/21157629_zpid/",
      "price": "$1,199,000",
      "bedsBaths": "3 bd / 3 ba",
      "size": "1,557 sf · 5,163 sf lot",
      "score": "7.32",
      "interior": "8.8",
      "space": "4.7",
      "commuteScore": "6.4",
      "schoolScore": "8",
      "school": "Los Cerritos",
      "rating": "8/10",
      "schoolNote": "official LBUSD",
      "commute": "22.7 min off-peak / 35–45 min rush",
      "notes": "Up from #11. Peninsula with barstool seating, fully open to the family room; full gut reno. Small 1,557 sf house. Open Sat 12–3 PM, Sun 12–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car",
      "openHouse": "Sat 12–3 PM, Sun 12–3 PM",
      "kitchen": "7.5"
    }
  ],
  "excludedGarage": {
    "heading": "Excluded: under a 2-car garage",
    "intro": "The 2-car garage rule (added Nov 21) is a hard filter. The four carried homes keep their earlier totals and are still active at unchanged prices; the new ones were not scored. Open houses were not checked for excluded homes. 2922 Radnor Ave, excluded on Nov 21 from Zillow's no-garage record, now qualifies (2-car attached per MLS).",
    "homes": [
      {
        "address": "731 N Leland Ave, San Pedro 90732",
        "href": "https://www.zillow.com/homedetails/731-N-Leland-Ave-San-Pedro-CA-90732/21304908_zpid/",
        "price": "$1,299,000",
        "score": "8.20",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "1-car garage (still active, unchanged)"
      },
      {
        "address": "3675 Palo Verde Ave, Long Beach 90808",
        "href": "https://www.zillow.com/homedetails/3675-Palo-Verde-Ave-Long-Beach-CA-90808/21187647_zpid/",
        "price": "$1,499,000",
        "score": "7.17",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "1-car garage (still active, unchanged)"
      },
      {
        "address": "5451 E Daggett St, Long Beach 90815",
        "href": "https://www.zillow.com/homedetails/5451-E-Daggett-St-Long-Beach-CA-90815/21203274_zpid/",
        "price": "$1,398,000",
        "score": "6.79",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "1-car garage (still active, unchanged; had qualified under the ADU rule)"
      },
      {
        "address": "3308 Faust Ave, Long Beach 90808",
        "href": "https://www.zillow.com/homedetails/3308-Faust-Ave-Long-Beach-CA-90808/21190951_zpid/",
        "price": "$1,249,000",
        "score": "6.28",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "1-car garage (still active, unchanged)"
      },
      {
        "address": "12209 Havelock Ave, Los Angeles 90230",
        "href": "https://www.zillow.com/homedetails/12209-Havelock-Ave-Los-Angeles-CA-90230/20440942_zpid/",
        "price": "$1,495,000",
        "score": "—",
        "garage": "none (gated driveway)",
        "openHouse": "not checked",
        "reason": "NEW. 4 bd / 4 full ba, but the MLS lists only a gated driveway (4 spaces) and no garage; also a **short sale** with an As-Is disclosure (was $2.15M under an earlier MLS#). Not scored."
      },
      {
        "address": "321 E Hullett St, Long Beach 90805",
        "href": "https://www.zillow.com/homedetails/321-E-Hullett-St-Long-Beach-CA-90805/21152027_zpid/",
        "price": "$779,000",
        "score": "—",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "NEW. 3/3, but 1-car attached garage (BHHS MLS); \"bring your personal style\" (dated); 2,970 sf lot. Not scored."
      },
      {
        "address": "3761 Lemon Ave, Long Beach 90807",
        "href": "https://www.zillow.com/homedetails/3761-Lemon-Ave-Long-Beach-CA-90807/21163443_zpid/",
        "price": "$950,000",
        "score": "—",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "NEW. 1-car garage; also 1¾ baths, no ADU. Not scored."
      },
      {
        "address": "6934 E Espanita St, Long Beach 90815",
        "href": "https://www.zillow.com/homedetails/6934-E-Espanita-St-Long-Beach-CA-90815/21211175_zpid/",
        "price": "$1,020,000",
        "score": "—",
        "garage": "1-car",
        "openHouse": "not checked",
        "reason": "NEW. Single-car garage; also 3/2, no ADU. Not scored."
      },
      {
        "address": "311 E Cummings Ln, Long Beach 90805",
        "href": "https://www.redfin.com/CA/Long-Beach/311-E-Cummings-Ln-90805/home/7623124",
        "price": "$785,000",
        "score": "—",
        "garage": "1-car (search snippet)",
        "openHouse": "—",
        "reason": "Redfin-only. 3/2, one garage. Not scored."
      }
    ]
  }
};
