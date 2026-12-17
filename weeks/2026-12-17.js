/* Week of 2026-12-17. Prepared Thursday, Dec 17, 2026 (Pacific).
   Weekly Thursday digest. Weights unchanged: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%. */
window.HOUSE_WEEKS = window.HOUSE_WEEKS || {};
window.HOUSE_WEEKS["2026-12-17"] = {
  "title": "House Search Digest — Dec 17, 2026",
  "weekLabel": "Thursday, Dec 17, 2026",
  "lede": "Single-family homes for sale in Long Beach, San Pedro, Torrance and Lomita, plus any other home in the search area that meets the criteria.",
  "prepared": "Prepared Thursday, Dec 17, 2026 (Pacific, America/Los_Angeles). Sources: Realtor.com ZIP searches (all 38 ZIPs), Redfin ZIP filter pages (21 of 38 ZIPs answered), Zillow page A-01 of box A plus each listing's Zillow page (status, price, open houses read in the browser Dec 17), totalsocalhomes.com MLS pages and photos, LAUSD Resident School Identifier, GreatSchools, Census geocoder + OSRM, Nominatim. Factor scores for unchanged listings carry from Dec 10/13.",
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
    "Source change: the Zillow search-page capture failed this week (the 19 result pages could not be saved), so there was no Zillow map extract. Zillow page A-01 of box A (41 newest listings) was hand-transcribed and every row used was re-checked on its Zillow page.",
    "Realtor.com ZIP searches covered all 38 ZIPs (447 listings; 65 never seen before, each checked on its Realtor.com page). Redfin stayed blocked (HTTP 202) for 17 ZIPs after three passes.",
    "Off-peak times are OSRM driving times on Census geocoder points. Rush hour is an estimate, not live traffic.",
    "Bath splits come from MLS pages (totalsocalhomes.com) and listing remarks, never Zillow's rounded count. Parking from MLS parking fields, Zillow Facts & features, and photos.",
    "Street noise uses OSRM nearest-road and Nominatim road classes: fronting an arterial −1.0; about one lot off −0.5. Plane noise is not deducted.",
    "Schools: LAUSD via the official Resident School Identifier; the LBUSD and TUSD locators need a browser token, so new Long Beach and Torrance schools are inferred or from GreatSchools “assigned” (marked unofficial).",
    "Open houses (Sat Dec 19 – Sun Dec 20) were read from each Zillow listing page in the browser on Thursday Dec 17. “None listed yet” = none posted yet; more may appear Friday."
  ],
  "rankingNote": "New #1: 3750 McNab Ave, Long Beach (7.99; $1,499,000 after a $100K cut on Dec 16), then 24213 Seagrove Ave, Carson (7.66; cut $130K to $999,999) and new 15213 Daphne Ave, Gardena (7.55). 2846 Ladoga Ave (6.29) is new at #10; 2956 Ladoga Ave (5.99) is back on market. 3210 S Walker Ave, San Pedro (would have been #4, 7.43) is excluded: only a 1-car garage and no off-street second spot. Under contract and removed: 634 Quincy Ave, 2021 Lees Ave and near miss 1958 Avenida Feliciano. 12 homes qualify; top near miss still 6220 E Los Santos (8.12). Zillow search capture failed this week; Realtor.com (all 38 ZIPs) and Redfin (21 ZIPs) filled in.",
  "radnor": {
    "kicker": "This week",
    "heading": "New #1 after a price cut; one remodel out on parking",
    "paragraphs": [
      "3750 McNab, a Carfax-style flip, takes #1 after its price cut put it at the $1.5M cap. Seagrove stays #2 after a $130K cut; Daphne (Gardena, 156th Street 9, 8-minute drive) is new at #3. 3210 S Walker was excluded for parking, so 2846 Ladoga moves into the Top 10. Scores for unchanged listings carry from Dec 10/13.",
      "3210 S Walker Ave would have been #4 (7.43) with a modern waterfall-island remodel and White Point 9, but Zillow lists only 1 parking space (a 1-car garage) and no driveway, so it fails the two-off-street-cars rule."
    ],
    "links": [
      {
        "label": "3750 McNab Ave",
        "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/"
      },
      {
        "label": "3210 S Walker Ave",
        "href": "https://www.zillow.com/homedetails/3210-S-Walker-Ave-San-Pedro-CA-90731/21315230_zpid/"
      }
    ]
  },
  "otherIntro": "The 2 qualifying homes below the Top 10, sorted by the same weighted total. Open house is Sat Dec 19 – Sun Dec 20.",
  "otherQualifying": [
    {
      "rank": 11,
      "area": "Carson",
      "links": [
        {
          "label": "17537 Sagebrush Way, Carson 90746",
          "href": "https://www.zillow.com/homedetails/17537-Sagebrush-Way-Carson-CA-90746/63093278_zpid/"
        }
      ],
      "price": "$859,999",
      "bedsBaths": "3 bd / 3 (MLS \"3\")",
      "sqft": "1,766",
      "adu": "—",
      "school": "Ralph Bunche K-8 8 (unofficial)",
      "offPeak": "16.2",
      "rush": "26–36",
      "score": "6.00",
      "kitchen": "5.0",
      "interior": "5.5",
      "space": "5.0",
      "commuteScore": "9.0",
      "schoolScore": "8",
      "notes": "2003 detached home in gated community (HOA $377, −0.75); oak island kitchen reads dated; small lot. Adjustments: HOA −0.75. Street: Sagebrush Way internal residential street; no deduction. Parking: Attached 2-car garage, direct access + driveway (MLS). School: Ralph Bunche K-8 (GreatSchools \"assigned\" via Redfin; Compton USD; unofficial). Open house: None listed yet.",
      "hoaPenalty": "−0.75",
      "garage": "2-car attached + driveway",
      "openHouse": "None listed yet",
      "badges": []
    },
    {
      "rank": 12,
      "area": "Long Beach",
      "links": [
        {
          "label": "2956 Ladoga Ave, Long Beach 90815",
          "href": "https://www.zillow.com/homedetails/2956-Ladoga-Ave-Long-Beach-CA-90815/21208432_zpid/"
        }
      ],
      "price": "$1,025,000",
      "bedsBaths": "3 bd / 3 (1 full + 2 ¾)",
      "sqft": "1,648",
      "adu": "—",
      "school": "Emerson Parkside Academy 8",
      "offPeak": "26.2",
      "rush": "41–51",
      "score": "5.99",
      "kitchen": "3.5",
      "interior": "7.2",
      "space": "6.0",
      "commuteScore": "5.0",
      "schoolScore": "8",
      "notes": "BACK ON MARKET. Back on market after a pending; closed U-galley with no island; pool, AC; Spring St one lot away. Adjustments: noise −0.5; nbhd +0.25. Street: Ladoga Ave residential; E Spring St ~69 m — about one lot off an arterial (−0.5). Parking: 2-car side-facing garage, direct access + driveway (MLS Garage Spaces 2, Parking Total 4). School: Emerson Parkside Academy (official LBUSD). Open house: Sun 1–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car side-facing + driveway",
      "openHouse": "Sun 1–4 PM",
      "badges": [
        "Back on market"
      ]
    }
  ],
  "newThisWeek": {
    "intro": "New vs the Dec 10 digest and the Dec 13 off-cycle digest.",
    "listings": [
      {
        "links": [
          {
            "label": "3750 McNab Ave, Long Beach 90808",
            "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/"
          }
        ],
        "price": "$1,499,000",
        "listed": "Over budget until cut to $1,499,000 on Dec 16",
        "result": "Qualifies (#1, 7.99)",
        "note": "Carfax-style flip: big waterfall-quartz island fully open to living/dining, accordion doors to covered patio and pool, all baths redone; at the $1.5M cap, Henry 7 inferred, 27.6-min drive near the 30 cap."
      },
      {
        "links": [
          {
            "label": "15213 Daphne Ave, Gardena 90249",
            "href": "https://www.zillow.com/homedetails/15213-Daphne-Ave-Gardena-CA-90249/20360362_zpid/"
          }
        ],
        "price": "$999,000",
        "listed": "Dec 13: school unverified",
        "result": "Qualifies (#3, 7.55)",
        "note": "8-minute drive and 156th Street 9 (official); bright wood-floor main level and a self-contained upstairs suite; galley kitchen with honey-wood cabinets and no island (April Ct-style kitchen risk). LAUSD now assigns 156th Street ES (9)."
      },
      {
        "links": [
          {
            "label": "2846 Ladoga Ave, Long Beach 90815",
            "href": "https://www.zillow.com/homedetails/2846-Ladoga-Ave-Long-Beach-CA-90815/21208456_zpid/"
          }
        ],
        "price": "$1,100,000",
        "listed": "On market ~Dec 14",
        "result": "Qualifies (#10, 6.29)",
        "note": "4/3 in the Plaza with a 2-car garage; honey-oak/granite kitchen with no island, dining in the kitchen area, one dated cherry-vanity bath."
      },
      {
        "links": [
          {
            "label": "2956 Ladoga Ave, Long Beach 90815",
            "href": "https://www.zillow.com/homedetails/2956-Ladoga-Ave-Long-Beach-CA-90815/21208432_zpid/"
          }
        ],
        "price": "$1,025,000",
        "listed": "Back on market (was Pending Dec 10)",
        "result": "Qualifies (#12, 5.99)",
        "note": "Closed U-galley with no island; pool, AC; Spring St one lot away (−0.5)."
      },
      {
        "links": [
          {
            "label": "3210 S Walker Ave, San Pedro 90731",
            "href": "https://www.zillow.com/homedetails/3210-S-Walker-Ave-San-Pedro-CA-90731/21315230_zpid/"
          }
        ],
        "price": "$1,499,000",
        "listed": "On market ~Dec 14",
        "result": "Excluded: parking (would be #4, 7.43)",
        "note": "Modern remodel with an oversized waterfall island and ocean-view deck, White Point 9; only a 1-car garage and street parking."
      }
    ],
    "notVetted": "2020 Cerritos Ave, Long Beach ($799,000, 5/4, 1925): new with 1 photo and no remarks; school not verified. Re-check next week.",
    "qualifyingIntro": "",
    "qualifying": []
  },
  "priceChanges": [
    {
      "links": [
        {
          "label": "3750 McNab Ave, Long Beach",
          "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/"
        }
      ],
      "from": "$1,599,000",
      "to": "$1,499,000",
      "delta": "−$100,000",
      "when": "Dec 16",
      "note": "Now inside the $1.5M cap; #1. (It was $1,639,000 in the Nov 28 extract.)"
    },
    {
      "links": [
        {
          "label": "24213 Seagrove Ave, Carson",
          "href": "https://www.zillow.com/homedetails/24213-Seagrove-Ave-Carson-CA-90745/21286675_zpid/"
        }
      ],
      "from": "$1,130,000",
      "to": "$999,999",
      "delta": "−$130,000",
      "when": "Dec 14",
      "note": "Stays #2."
    }
  ],
  "priceChangeNote": "No other qualifier or near miss changed price. Removed home 354 E Carson St was cut $25,000 to $1,425,000 (Dec 16).",
  "statusChanges": [
    {
      "title": "634 Quincy Ave, Long Beach 90814 — under contract (removed)",
      "body": "Was #4 (7.01) at $1,385,000 on Dec 13.",
      "links": [
        {
          "label": "634 Quincy Ave",
          "href": "https://www.zillow.com/homedetails/634-Quincy-Ave-Long-Beach-CA-90814/21213979_zpid/"
        }
      ]
    },
    {
      "title": "2021 Lees Ave, Long Beach — under contract (removed)",
      "body": "Was #6 (6.79) at $1,275,000 on Dec 13.",
      "links": []
    },
    {
      "title": "1958 Avenida Feliciano, Rancho Palos Verdes 90275 — under contract (removed)",
      "body": "Was near miss NM3 (7.14) at $1,450,000.",
      "links": [
        {
          "label": "1958 Avenida Feliciano",
          "href": "https://www.zillow.com/homedetails/1958-Avenida-Feliciano-Rancho-Palos-Verdes-CA-90275/21347582_zpid/"
        }
      ]
    },
    {
      "title": "Previously removed and toured homes",
      "body": "5103 E Peabody St off market; 211 N Western Ave no longer shows “For sale” (status unclear); 1929 April Ct (toured Dec 8) off market. 2056 242nd St, 2200 Mantis Ave, 3675 Palo Verde Ave and 954 W 6th St unchanged.",
      "links": []
    }
  ],
  "corrections": [
    {
      "title": "Removed by Anish (Dec 13, permanent)",
      "body": "1876 Petaluma Ave, 1911 El Rey Rd, 2102 Pattiz Ave, 2368 253rd St, 354 E Carson St, 5103 E Peabody St, 6702 E El Progreso St, 211 N Western Ave, 2922 Radnor Ave. Dec 8 toured homes also stay out."
    },
    {
      "title": "Re-scored this week",
      "body": "24213 Seagrove: kitchen 5.5 → 5.0 and interior 6.5 → 6.0 (all 44 photos reviewed: galley, no island), space 9.0 → 9.5 (price cut), school now official Broad Ave 7 (7.73 → 7.66). 2835 Alberta: new −0.5 noise for S Western Ave ~43 m (7.52 → 7.02)."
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
          "school": "Gant ES 9 (unofficial) · 25.7 / 41–51",
          "why": "NM1, score 8.12 (K 8.8 · I 8.3 · S 6.5 · C 5.1 · Sch 9; nbhd +0.25). 4 bd / 2.5 (2 full + 1 half, MLS); no ADU. Generous island open to living/dining, full remodel, pool and spa; only 2.5 baths. Parking: Detached garage ~18'7\"×19'6\" (floor plan), MLS Garage Spaces 2 — tight side-by-side. Open house: None listed yet."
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
          "school": "Arlington ES 9 · 9.6 / 15–22",
          "why": "NM2, score 7.30 (K 4.5 · I 7.0 · S 4.8 · C 10.0 · Sch 9). 3 bd / 2.5 (2 full + 1 half, MLS); no ADU. Shortest drive in the search and Arlington 9; L-kitchen with no island; small. Parking: 2-car garage, side-facing, multi-door (MLS). Open house: Sat 12–3 PM, Sun 1–4 PM."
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
          "school": "Cabrillo Avenue ES 9 · 22.0 / 35–45",
          "why": "NM3, score 7.10 (K 8.0 · I 7.5 · S 6.5 · C 6.6 · Sch 9; noise −0.5; nbhd −0.25). 4 bd / 2.5 (2 full + 1 half, MLS); no ADU. Remodeled Craftsman with white island kitchen open to living, very low price; parking unknown, busy-ish street, less kid-friendly spot. Parking: PARKING UNCONFIRMED: MLS lists no garage or parking spaces. Open house: None listed yet."
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Excluded this week",
      "paragraphs": [
        "3917 Edgehill Dr, LA 90008 ($1,299,000): 1939 Tudor with a closed galley kitchen and vintage baths (the April Ct pattern).",
        "23041 Nicolle Ave, Carson ($949,000): needs work (bare subfloor upstairs, dated baths).",
        "3132 W 152nd St, Gardena ($1,250,000): Lawndale ESD; nearest elementaries rated 6 and 3.",
        "3678 Kensley Dr, Inglewood: guard-gated, school ~1/10. 21904 Millpoint Ave, Carson: Del Amo ES 6. 4183 6th Ave and 1445 W 92nd St, LA: school.",
        "7055 Island Village Dr, Long Beach: cut to $999,000 but still a 31.5-min drive and a gated PUD. 2020 Cerritos Ave, Long Beach: 1 photo, school not verified; re-check next week."
      ]
    }
  ],
  "openQuestions": [
    {
      "question": "Are 3750 McNab and 2846 Ladoga zoned where we think?",
      "detail": "Henry 7 and Emerson Parkside 8 are inferred from official neighbors; the LBUSD locator needs a browser session.",
      "links": [
        {
          "label": "3750 McNab Ave",
          "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/"
        },
        {
          "label": "2846 Ladoga Ave",
          "href": "https://www.zillow.com/homedetails/2846-Ladoga-Ave-Long-Beach-CA-90815/21208456_zpid/"
        }
      ]
    },
    {
      "question": "Is 3750 McNab's garage side-by-side?",
      "detail": "MLS Garage Spaces 2, wide single door at the end of a gated driveway; tandem not listed but not seen.",
      "links": [
        {
          "label": "3750 McNab Ave",
          "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/"
        }
      ]
    },
    {
      "question": "Are Marion Way and Edith Way fully detached?",
      "detail": "MLS still says “1 Common Wall” (re-read Dec 17). Ask the agent or check at Marion's open house (Sat/Sun 12–3 PM).",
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
    "title": "Coverage and unofficial data",
    "paragraphs": [
      "No Zillow map extract this week (capture failed). Redfin stayed blocked (HTTP 202) for 90505, 90802, 90805, 90806, 90807, 90814, 90277, 90278, 90274, 90275, 90230, 90232, 90045, 90293, 90502, 90744 and 90745; Realtor.com covered all 38 ZIPs (0 houses returned for 90245, 90266, 90254, 90277, 90293, 90094; Redfin covered 90245 and 90266).",
      "Judgment calls: −0.5 noise for 2835 Alberta (Western Ave ~43 m) and 2956 Ladoga (Spring St ~69 m), from road geometry. 15213 Daphne's side-by-side spot was judged from photos. Rush-hour times are estimates."
    ]
  },
  "weightsNote": "Ranked by a weighted total out of 10: kitchen 20%, interior 20%, space 25%, commute 20%, school 20%. After the weighted sum: gated HOA −0.75; street noise −1.0 (fronting a busy road) or −0.5 (about one lot off); neighborhood fit +0.25 for Long Beach east of the airport (−0.25 for a less kid-friendly San Pedro spot). Homes outside the preferred areas are never dropped; they just get no bonus. Parking: 2-car garage, or 1-car + side-by-side spot (−0.4 space); no tandem. 2.5-bath homes are listed as near misses. Open houses are Sat Dec 19 – Sun Dec 20, read from each Zillow listing page in the browser on Dec 17; “None listed yet” = none posted as of Thursday morning.",
  "top10": [
    {
      "rank": 1,
      "address": "3750 McNab Ave, Long Beach 90808",
      "href": "https://www.zillow.com/homedetails/3750-McNab-Ave-Long-Beach-CA-90808/21187179_zpid/",
      "price": "$1,499,000",
      "bedsBaths": "5 bd / 3 (2 full + 1 ¾, MLS)",
      "size": "2,328 sf · 5,347 sf lot",
      "score": "7.99",
      "kitchen": "9.3",
      "interior": "9.0",
      "space": "7.2",
      "commuteScore": "4.4",
      "schoolScore": "7",
      "school": "Henry ES",
      "rating": "7/10",
      "schoolNote": "unofficial — inferred: neighbors 3675 Palo Verde and 3308 Faust are officially Henry per LBUSD; campus ~0.3 mi east; unofficial",
      "commute": "27.6 min off-peak / 43–53 min rush",
      "notes": "NEW. Price drop: −$100,000 on Dec 16 to $1,499,000 (now inside the $1.5M cap). Carfax-style flip: big waterfall-quartz island fully open to living/dining, accordion doors to covered patio and pool, all baths redone; at the $1.5M cap, Henry 7 inferred, 27.6-min drive near the 30 cap. Adjustments: nbhd +0.25. Street: McNab Ave residential; Snowden Ave ~71 m (residential); Conant St ~128 m; no deduction. Parking: Detached 2-car garage (MLS Garage Spaces 2, wide single glass door, tandem not listed) at the end of a long gated driveway; side-by-side assumed, not seen. School: Henry ES (inferred: neighbors 3675 Palo Verde and 3308 Faust are officially Henry per LBUSD; campus ~0.3 mi east; unofficial). Open house: None listed yet.",
      "hoaPenalty": "—",
      "garage": "2-car detached (side-by-side assumed)",
      "openHouse": "None listed yet",
      "badges": [
        "New",
        "Price drop"
      ]
    },
    {
      "rank": 2,
      "address": "24213 Seagrove Ave, Carson 90745",
      "href": "https://www.zillow.com/homedetails/24213-Seagrove-Ave-Carson-CA-90745/21286675_zpid/",
      "price": "$999,999",
      "bedsBaths": "7 bd / 4 full (MLS/Redfin)",
      "size": "3,432 sf · 5,028 sf lot",
      "score": "7.66",
      "kitchen": "5.0",
      "interior": "6.0",
      "space": "9.5",
      "commuteScore": "8.4",
      "schoolScore": "7",
      "school": "Broad Avenue ES",
      "rating": "7/10",
      "schoolNote": "official — official LAUSD RSI, 0.4 mi",
      "commute": "17.7 min off-peak / 28–38 min rush",
      "notes": "Price drop: −$130,000 on Dec 14 ($1,130,000 → $999,999). Huge 7 bd / 4 ba for under $1M after the price cut, short drive, Broad Ave 7 now official; kitchen (now seen) is a white shaker/quartz galley with no island, builder-grade finishes. Street: Seagrove Ave cul-de-sac (OSM residential); no arterial within 100 m; no deduction. Parking: Attached 2-car garage + long driveway (MLS Garage Spaces 2; remarks). School: Broad Avenue ES (official LAUSD RSI, 0.4 mi). Open house: None listed yet.",
      "hoaPenalty": "—",
      "garage": "2-car attached + long driveway",
      "openHouse": "None listed yet",
      "badges": [
        "Price drop"
      ]
    },
    {
      "rank": 3,
      "address": "15213 Daphne Ave, Gardena 90249",
      "href": "https://www.zillow.com/homedetails/15213-Daphne-Ave-Gardena-CA-90249/20360362_zpid/",
      "price": "$999,000",
      "bedsBaths": "3 bd / 3 full (MLS \"3\"; 2 on main + spa bath upstairs)",
      "size": "2,090 sf · 5,351 sf lot",
      "score": "7.55",
      "kitchen": "4.5",
      "interior": "6.0",
      "space": "6.6",
      "commuteScore": "10.0",
      "schoolScore": "9",
      "school": "156th Street ES",
      "rating": "9/10",
      "schoolNote": "official — official LAUSD RSI",
      "commute": "7.8 min off-peak / 12–18 min rush",
      "notes": "NEW. 8-minute drive and 156th Street 9 (official); bright wood-floor main level and a self-contained upstairs suite; galley kitchen with honey-wood cabinets and no island (April Ct-style kitchen risk). Street: Daphne Ave residential; W 152nd St ~26 m (residential); Marine Ave ~120 m (noted, no deduction). Parking: 1-car garage + extended driveway; photos show a side-by-side spot beside the garage apron (in front of the side gate), so both cars can get out (−0.4 space). School: 156th Street ES (official LAUSD RSI). Open house: None listed yet.",
      "hoaPenalty": "—",
      "garage": "1-car + side-by-side driveway spot",
      "openHouse": "None listed yet",
      "badges": [
        "New"
      ]
    },
    {
      "rank": 4,
      "address": "4537 Linden Ave, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/4537-Linden-Ave-Long-Beach-CA-90807/21157629_zpid/",
      "price": "$1,199,000",
      "bedsBaths": "3 bd / 3 (1 full + 2 ¾)",
      "size": "1,557 sf · 5,163 sf lot",
      "score": "7.32",
      "kitchen": "7.5",
      "interior": "8.8",
      "space": "4.7",
      "commuteScore": "6.4",
      "schoolScore": "8",
      "school": "Los Cerritos ES",
      "rating": "8/10",
      "schoolNote": "official — official LBUSD",
      "commute": "22.7 min off-peak / 35–45 min rush",
      "notes": "Peninsula kitchen fully open to family room; full gut reno; small house. Street: Linden Ave residential; Atlantic Ave ~110 m (noted, no deduction). Parking: Detached 2-car garage + additional driveway parking (remarks). School: Los Cerritos ES (official LBUSD). Open house: Sat 12–4 PM, Sun 12–4 PM (also Fri Dec 18 1–5 PM).",
      "hoaPenalty": "—",
      "garage": "2-car detached + driveway",
      "openHouse": "Sat 12–4 PM, Sun 12–4 PM (also Fri Dec 18 1–5 PM)",
      "badges": []
    },
    {
      "rank": 5,
      "address": "2835 Alberta St, Torrance 90501",
      "href": "https://www.zillow.com/homedetails/2835-Alberta-St-Torrance-CA-90501/21271266_zpid/",
      "price": "$1,250,000",
      "bedsBaths": "4 bd / 3 (MLS \"3\", split not listed)",
      "size": "2,364 sf · 5,003 sf lot",
      "score": "7.02",
      "kitchen": "5.5",
      "interior": "6.0",
      "space": "7.5",
      "commuteScore": "9.7",
      "schoolScore": "7",
      "school": "Torrance ES",
      "rating": "7/10",
      "schoolNote": "unofficial — GreatSchools \"assigned\" via Redfin; TUSD locator not reachable — unofficial",
      "commute": "15.1 min off-peak / 23–30 min rush",
      "notes": "Short drive and good size; dark-wood/granite peninsula kitchen reads traditional; now −0.5 for Western Ave ~43 m. Adjustments: noise −0.5. Street: Alberta St residential; S Western Ave ~43 m — about one lot off a major arterial (−0.5, new this week). Parking: Detached 2-car garage facing front + spacious driveway (MLS Garage Spaces 2; remarks). School: Torrance ES (GreatSchools \"assigned\" via Redfin; TUSD locator not reachable — unofficial). Open house: Sun 11 AM–3 PM.",
      "hoaPenalty": "—",
      "garage": "2-car detached + spacious driveway",
      "openHouse": "Sun 11 AM–3 PM",
      "badges": []
    },
    {
      "rank": 6,
      "address": "2425 Heather Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2425-Heather-Ave-Long-Beach-CA-90815/21202675_zpid/",
      "price": "$1,139,000",
      "bedsBaths": "3 bd / 3 full",
      "size": "2,000 sf · 6,248 sf lot",
      "score": "6.89",
      "kitchen": "6.2",
      "interior": "7.6",
      "space": "6.8",
      "commuteScore": "5.4",
      "schoolScore": "8",
      "school": "Bixby ES",
      "rating": "8/10",
      "schoolNote": "official — official LBUSD",
      "commute": "24.6 min off-peak / 40–50 min rush",
      "notes": "Good East LB pocket with RV parking; kitchen connects to living but no island; near the Diagonal. Adjustments: noise −0.5; nbhd +0.25. Street: Heather Ave residential; Los Coyotes Diagonal ~40 m — one lot off (could back onto it; confirm). Parking: 2-car garage, direct access + driveway + carport + 12×50 RV/boat pad (MLS Parking Total 7). School: Bixby ES (official LBUSD). Open house: Sat 12–3 PM, Sun 1:30–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car + driveway, carport, RV pad",
      "openHouse": "Sat 12–3 PM, Sun 1:30–4 PM",
      "badges": []
    },
    {
      "rank": 7,
      "address": "1524 W 5th St, San Pedro 90732",
      "href": "https://www.zillow.com/homedetails/1524-W-5th-St-San-Pedro-CA-90732/21351518_zpid/",
      "price": "$1,250,000",
      "bedsBaths": "3 bd / 3 full",
      "size": "2,376 sf · 7,095 sf hillside lot",
      "score": "6.70",
      "kitchen": "4.0",
      "interior": "5.0",
      "space": "7.9",
      "commuteScore": "5.6",
      "schoolScore": "9",
      "school": "7th Street Arts Magnet via guaranteed LAUSD path",
      "rating": "9/10",
      "schoolNote": "official — Choices application",
      "commute": "24.4 min off-peak / 39–49 min rush",
      "notes": "Roomy with Seventh Street 9; compact, partly updated U-kitchen (interior red flag); hillside yard unverified. Street: W 5th St residential; Western Ave ~100 m (noted). Parking: Attached 2-car garage, direct access, single door + driveway (MLS). School: 7th Street Arts Magnet via guaranteed LAUSD path (Choices application). Open house: None listed yet.",
      "hoaPenalty": "—",
      "garage": "2-car attached",
      "openHouse": "None listed yet",
      "badges": []
    },
    {
      "rank": 8,
      "address": "4000 Marion Way, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/4000-Marion-Way-Long-Beach-CA-90807/21161858_zpid/",
      "price": "$1,265,000",
      "bedsBaths": "3 bd / 3 full",
      "size": "2,491 sf · 5,914 sf corner lot",
      "score": "6.47",
      "kitchen": "4.5",
      "interior": "6.7",
      "space": "8.3",
      "commuteScore": "6.5",
      "schoolScore": "8",
      "school": "Los Cerritos ES",
      "rating": "8/10",
      "schoolNote": "official — official LBUSD",
      "commute": "22.3 min off-peak / 35–45 min rush",
      "notes": "Big for the price in gated Crown Pointe (−0.75); dark U-kitchen, no island; MLS still says \"1 Common Wall\". Adjustments: HOA −0.75. Street: Cul-de-sac inside gated community. Parking: 2-car garage (MLS Garage Spaces 2). School: Los Cerritos ES (official LBUSD). Open house: Sat 12–3 PM, Sun 12–3 PM.",
      "hoaPenalty": "−0.75",
      "garage": "2-car",
      "openHouse": "Sat 12–3 PM, Sun 12–3 PM",
      "badges": []
    },
    {
      "rank": 9,
      "address": "635 Edith Way, Long Beach 90807",
      "href": "https://www.zillow.com/homedetails/635-Edith-Way-Long-Beach-CA-90807/21161838_zpid/",
      "price": "$1,199,999",
      "bedsBaths": "3 bd / 3 (1 full + 2 ¾)",
      "size": "2,478 sf · 6,514 sf lot",
      "score": "6.47",
      "kitchen": "3.5",
      "interior": "7.1",
      "space": "8.7",
      "commuteScore": "6.6",
      "schoolScore": "8",
      "school": "Los Cerritos ES",
      "rating": "8/10",
      "schoolNote": "official — official LBUSD",
      "commute": "22.0 min off-peak / 35–45 min rush",
      "notes": "Gated Crown Pointe (−0.75); dated traditional kitchen; MLS still says \"1 Common Wall\". Adjustments: HOA −0.75. Street: Quiet street inside gated community. Parking: Detached 2-car garage (MLS). School: Los Cerritos ES (official LBUSD). Open house: None listed yet.",
      "hoaPenalty": "−0.75",
      "garage": "2-car detached",
      "openHouse": "None listed yet",
      "badges": []
    },
    {
      "rank": 10,
      "address": "2846 Ladoga Ave, Long Beach 90815",
      "href": "https://www.zillow.com/homedetails/2846-Ladoga-Ave-Long-Beach-CA-90815/21208456_zpid/",
      "price": "$1,100,000",
      "bedsBaths": "4 bd / 3 (MLS \"3\", all listed as remodeled)",
      "size": "1,616 sf · 5,539 sf lot",
      "score": "6.29",
      "kitchen": "4.0",
      "interior": "5.8",
      "space": "6.0",
      "commuteScore": "4.9",
      "schoolScore": "8",
      "school": "Emerson Parkside Academy",
      "rating": "8/10",
      "schoolNote": "unofficial — inferred: 2956 Ladoga, ~0.2 mi north, is officially Emerson Parkside; unofficial",
      "commute": "26.3 min off-peak / 41–51 min rush",
      "notes": "NEW. 4/3 in the Plaza with a 2-car garage; honey-oak/granite kitchen with no island, dining in the kitchen area, one dated cherry-vanity bath. Adjustments: nbhd +0.25. Street: Ladoga Ave residential; nearest other roads Monogram/Knoxville (residential); no deduction. Parking: Detached 2-car garage at rear (MLS Garage Spaces 2, wide multi-car door) + long widened driveway. School: Emerson Parkside Academy (inferred: 2956 Ladoga, ~0.2 mi north, is officially Emerson Parkside; unofficial). Open house: Sun 1–4 PM.",
      "hoaPenalty": "—",
      "garage": "2-car detached + long driveway",
      "openHouse": "Sun 1–4 PM",
      "badges": [
        "New"
      ]
    }
  ],
  "excludedGarage": {
    "heading": "Excluded: parking",
    "intro": "Parking rule: 2-car garage, or 1-car + separate side-by-side spot; no tandem.",
    "homes": [
      {
        "address": "3210 S Walker Ave, San Pedro 90731",
        "href": "https://www.zillow.com/homedetails/3210-S-Walker-Ave-San-Pedro-CA-90731/21315230_zpid/",
        "price": "$1,499,000",
        "score": "7.43 (would be #4)",
        "garage": "1-car garage only (1 total space)",
        "openHouse": "None listed yet",
        "reason": "Zillow Facts & features: “1 total space, garage, 1 garage space”, no driveway or other off-street spaces; MLS remarks: “detached garage, and street parking”. Two cars can’t park off the street."
      }
    ]
  }
};
