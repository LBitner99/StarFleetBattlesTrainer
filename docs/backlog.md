# Backlog

Known problems and loose ends. The first section (v199) is the result of the backlog resolution pass: every item was either built or closed with a reason. The sections after it are the older detail, kept for reference.

## Backlog resolution (v199)

Every item below was reviewed. **Built** = done in this pass or earlier; **Closed** = will not be built, with the reason; **Open** = kept on purpose. "Text not supplied" means the rules live in a module or book that is not in the files supplied (Module J, Module R10, Module B and similar), so they cannot be built without guessing.

**Built or finished**
- Debrief audit (bug list, v183/v184): every suggestion in the debrief was re-read against the rules in force. All use Basic Set features only, except the ones already gated on HET, sideslip, high energy turns and overloads. The rules-in-force line in the log now also lists the Master Rulebook and scenario options (fighters, Orion mounts, landing, legendary officers, mine detection, shotgun, plasma-F downloads, reserve impulse, hidden movement, extended tractor range, web, wounded crew, floating map, computer options).
- Orion Y175 drone rack refit (R8.R2): from game year 175 every type-A rack on an Orion ship is a type-C rack (1 BPV each) with double reloads.
- SG8: the attacker now chooses the entry edge and the speed (SG8.2). Two adjacent edges at once are not offered.
- SH5 variations: D6, D7 or E4 instead of the F5 (SH5.62, SH5.71), a CV instead of the auxiliary carrier (SH5.62), the B refit for the F5 (SH5.73). Not offered: the Q-ship swap (SH5.72) and the Advanced Missions frigate and AuxCVL pairs (SH5.61), because the victory test counts the 12 fighters.
- Year selection for SG8 and the other scenarios: the Game year picker (v186) covers it; choose "Scenario year" in the Mission box. It is not applied automatically on purpose, so a game stays unlimited until you pick a year.
- Reloads (v197) and SG9 (v198): see the audit.

**Closed: will not be built (reason)**
- Gorn battlecruiser sabot refit, plasma sabot, plasma carronade: text not supplied (Module R10; only a one-paragraph blurb FP11.0).
- Aegis (D13) on the AFF and the EFF's limited aegis, the AFF's two deck crews: text not supplied (Module J); deck crews have no effect without fighters on that ship.
- Fighter servicing and the other fighter rules (J4.8 rearming and repair, J7 dogfights, other fighter types, fighters controlling seeking weapons, fighters on the NCL/bases): Module J text not supplied. The CV, CVS and AxCVL fly the AAS as the Basic Set says. CVS TAAS-E / TADSC stats and the AxCVL's 100 spaces of drone storage and other empires' weapon fits: not needed for a solo trainer.
- Advanced Missions SSD book ships (the inventory further down): not planned. Each ship needs its own SSD read, many need systems that are not built (scout functions G24, mines M9, the mauler, stasis, docking). Any single ship can be added on request.
- Starbase extras: docking and docked warships (C13), augmentation modules and docked pods, special sensors and scout functions (G24), UIM and security stations, the Federation Y181 fighter bay and the base's fighters and PFs, the Romulan cloak option, the rack-by-module drone rack loss, the owner's choice on phaser hits, the Plasma-D and Ph-G stand-ins, type-H magazine details: none changes a solo assault result enough to justify the work, or the text is not supplied.
- SG8: rotation rate choice (C3.71), flagship command limit, drone speed and refit agreement, two-race alliance (SG8.63), balance options SG8.71 to SG8.73: balance and multi-player options, not needed solo.
- SG3: Tholian 2xPC list (the table gives the Tholians a pair of defenders and no attackers, which this game's single rescue ship cannot play), the third-player option, SG3.64 modules and minefields.
- SH2: WB+ is flown as a plain WB (the WB refit is Module Y1, text not supplied); half boarding parties, fire control that cannot be turned off, tractors and transporters while surprised, the CC's special drones and MRS shuttles: no effect on a solo result.
- SH3: meteor break-up and fragments (SH3.47) and the Klingon withdrawal declaration (SH3.48): the meteor cannot be shot in this game and the computer never withdraws.
- SH4: second-player option and the F5's special drones.
- SH5: special drones (SH5.431, SH5.432), fighter separation (SH5.41), the admin shuttles as fighters (SH5.42), the second-player options.
- Orion mounts: Phaser-G and Plasma-G/S (the CR has no two adjacent centreline mounts and Phaser-G is not in the game), Disruptor-40 (range table stops at 30), Aux/AWR/Repair/barracks/rack E and G options, FA instead of wing arcs for disruptors, the swivel plasma mount, the cartel tables and tactical intelligence (D17 not in the game).
- Game year: the computer's fixed fleets are only warned, not filtered; refit years for pods, the type-G rack and the Kzinti C-8/C-14 refits (no year in the text or ship not in the game).
- NCL: map silhouette (the 3D model is the new one), the all-anti-drone reload set, transporter bombs, the SSD header entries and the admin shuttles' hit points.
- Commander's Option Items: transporter bombs, NSM, web anchors, extra UIM purchase, 2-seat fighters, EW pods, extra deck crews, drone type replacements and speed/range upgrades (one global drone type), the 30% limit, fighters in the 20% base, the computer buying options.
- Reloads: crew units doing the loading, unloading racks, mixed drone types, scatter-pack and fighter reloads.
- SG9: (you can steer a monster you control since v201), S6.1 results with no means in the game, amoeba division in this scenario, SG9.6 variations and SG9.7 balance, the Moray Eel and Planet Crusher as the monster (no lab research for them).

**Open on purpose (not blocked, not done)**
- Test the type-G rack against real drone attacks in a long game (v174 tug block).
- ~~A player-steered monster in SG9~~ built in v201: the controlling player picks automatic, straight at the enemy, away from his ship, or a fixed facing A to F (SG9.48). Not built: the Moray Eel and Planet Crusher firing and moving as ships (they are not offered in SG9).
- Ship picks from the Advanced Missions book, one at a time, when you ask. Built so far: Federation (New) Light Cruiser (v190) and Federation Frigate (R2.25, v201).
- Rules re-check (next): the full audit against both rulebooks and the Rules status box.

## Reference detail (older entries)

## Bugs

- **Post-game strategy analysis (reported 2026-11-21; fixed in v183 and v184, audit still open).** The debrief advised HET (and high energy turns, sideslip, overloads) in a Basic Set game where those rules were off. v183 gated those pieces of advice; v184 writes the rules in force (preset, every option on and off) as the oldest line of the game log when the game starts, and the debrief reads them back from that log line (`rulesLine`, `ruleOn` in `js/33-debrief.js`), so changing options afterwards cannot change the advice. Still to do: audit every other debrief suggestion against the rules in force (so far only HET, sideslip, high energy turns and overloads are gated; the others were read and use Basic Set features only), and add the Master Rulebook and scenario options (landing, zones, cloak, legendary officers and so on) to the logged list.

- **Romulan ship selector: fixed in v177.** The Romulan, Kzinti and Tholian race lists held the Q-ships of the race they borrow from (R1.7A), so clicking one switched the tab to Gorn, Klingon or Federation. Q-ships are now listed only under the Federation, Klingon and Gorn. The SG4 convoy Q-ship option still gives a Romulan, Kzinti or Tholian game the borrowed Q-ship (R1.7A), because it picks it by race, not from the list.

## Open items from the scenario work

- **Federation (New) Light Cruiser (v190): what was not built and why.** The map token reuses the old light cruiser's silhouette (the 3D model is the new one). The rack note (one of the reloads is entirely anti-drones, two reloads before Y175 and three after) is still not modelled as a separate all-anti-drone reload (reloads themselves are tracked since v197, one stockpile of drones); the NCL has no ADD launcher. Transporter bombs, the DK:6 and CR:6 entries on the SSD header, and the four administrative shuttles' hit points are not used. Crew units (36) were counted from the scan. The Advanced Missions SSD book (148 pages, 2014) is now available: it also holds the Federation CL variants, fleet repair dock, Klingon D7A and others, the Kzinti light carrier and escort carrier, Gorn dreadnought and battle destroyer, Orion ships and many more, so more ships can be added from it.
- **Orion option mounts and OAKDISC (v176): what was not built and why.** Built for the Orion Raider Cruiser only (the only Orion ship in the game), behind a Master Rulebook switch. Not built: Phaser-G and Plasma-G/S (G and S need two adjacent centerline mounts, which the CR does not have, and Phaser-G is not in the game); Disruptor-40 (the disruptor range table stops at 30); Aux, AWR, Repair, barracks and Drone rack E/G options; choosing FA instead of the default wing arcs for disruptors (R8.R3); the swivel plasma mount is just given the wider forward plasma arc (swivel is not modelled); the cartel availability tables (G15.44) and tactical intelligence to reveal the pirate's mounts (SG6.61), so computer pirates roll a rough table and you can see what they carry; the Y175 type-C drone rack conversion (R8.R2; no year selection yet); sabot and plasma carronades. The mounts are drawn in the three boxes at the bottom of the (synthetic) CR sheet. Mount weapon BPV costs are fractions (Phaser-2 -0.25, Phaser-3 -0.5), so a CR can have a BPV like 92.5.
- **Game year (v186): what was not built and why.** Not tied to the year: year-dependent rules (photon and disruptor range tables, drone speeds and rack types, plasma shotgun, DERFACS, PF and fighter availability), which follow the Rules level switches instead; the computer's fixed fleets (SG2, SG3, SG8 lists) are not filtered (a warning is shown if they include a ship or refit not yet in service); the year is not applied automatically when a scenario is chosen (pick Scenario year); the refit years for pods and the type-G anti-drone rack refit (no year found), the Kzinti C-8/C-14 refits (not in the game) are not limited or are approximate; the Federation Y181 starbase fighter bay is not built. Ship years are the start of series production; a ship that appears earlier as a prototype is not allowed.
- **Starbase damage (R1.1D, v182): what was not built and why.** (1) Cargo hits on a module cannot be scored on warships docked inside it (R1.1D 2A, C13.62): docking inside a starbase is not built, so after the repair boxes are gone the hits go to the next DAC column; in the rulebook example from hit 50 on, the book puts those hits on the docked D5. (2) Special sensors (R1.1E, scout functions): not on the sheet, so a phaser damage point never destroys one (hit 12 of the book example). (3) Augmentation modules and docked pods (R1.1B, R1.1D 4): not built, so step 4 goes only to docking modules whose armor is gone. (4) Which drone rack is lost: the rack count is kept as a total, so the highest-numbered rack is disabled, not the one in the module that was hit. (5) Klingon UIM and security stations beyond the one flag-bridge-style box per module, the Federation Y181 fighter bay, labs and other core functions have no game effect. (6) Core box counts (48 center hull, 28 cargo) were read from the SSD image and could be off by a few. (7) When a phaser hit scores on a module the owner's choice is not asked: the Ph-4 are lost first.
- **Starbase (SB, v180, corrected in v181): what was not built and why.** v181 correction: the second Starbase SSD page (SSD book page 25) was not read in v180. It gives explosion strength 54 (was a guess of 30), per-module weapon arcs (module 1 FX, 2 RS+LF, 3 RS+LR, 4 RX, 5 LS+RR, 6 LS+RF; now applied to each module's Ph-4, W2, W1 and W4 weapons) and only three W3 boxes with the R1.1A plasma-rack arcs (ADD count 3, and 3 stand-in Ph-3 for the Gorn and Romulan; was 6). Page 25 also shows items still not built: 6 UIM modules and 6 Klingon security stations (a UIM controls all disruptors), 4 flag bridge boxes, labs, core transporters, 12 transporter bombs, the DERFACS H&R box, special sensors and the scout functions summary (G24), the Federation Y181 fighter bay (12 fighters), and the core armor rows. Their box counts were not taken from the image. Built: five racial starbases (Federation, Klingon, Kzinti, Gorn, Romulan; `data/starbase.js`, generated from the SSD book page 24 and the R1.1A weapon table, `js/28e-starbase.js`), six shields of 50 boxes (Y170 refit: 70, Y175 refit: 80, with the extra armour boxes), BPV 600/650/675, 12 Ph-4 and six W2 Ph-3, the race's W1 and W4 weapons, rotation rate 4 (C3.72), seeking-weapon control of twice the sensor rating (R1.1A), and the full SG8.61 fleets with the SG8.2 balance, SG8.62 and SG8.63-size options. Not built:
  - The R1.1D damage procedure was built in v182 (see its entry above); the sheet now has the six modules and the core. Docked ships, the hangar, PF and power augmentation modules and docked pods (R1.1B, R1.1F, C13.6 to C13.8) are not built; R1.1B1 says to ignore the augmentation modules in the Basic Set.
  - The SSD sheet is a synthetic layout (grouped by module and core, not the drawn picture). Counts were read from the image and are approximate (v182 totals: battery 44, transporters 22, center hull 84; older figures below are superseded): APR 52 core boxes plus 36 AWR boxes (all 88 are treated as AWR-capable so the base can arm photons, H4.3), Cargo 28 plus 180 repair boxes (repair boxes are cargo in the Basic Set), 12 shuttles (hangar module shuttles ignored), 12 tractors, 24 batteries, 16 excess damage boxes.
  - Weapon arcs follow the module arcs printed on the SSD (see the v181 correction above). W2: Ph-G does not exist in the game, so six Ph-3 are used (the R1.1A note allows this before the weapon was invented). W3: Gorn and Romulan Plasma-D racks are not built; three Ph-3 with the rack arcs stand in (the R1.1A note for before Y165, so a small departure from Y168). Type-H drone racks hold 20 drones in one rack and launch one per turn (FD3.8 to FD3.84: the five magazines, the type-VI magazine, magazine damage and four-impulse switching are not modelled); ADD-30s hold 30 anti-drones (FD3.86, E5.53: magazine switching not modelled).
  - Not built: limited and full aegis (D13.4, D13.0; the game has no aegis rules); Klingon UIM modules, security stations and flag bridges; the Federation Y181 refit (+20, 12-fighter bay); the Romulan cloak (+90 BPV); the 24 base fighters and PF/escort ships (R1.1C, R1.1E); special sensors dying on phaser damage points; the 4 probes launch as one probe type only.
  - Explosion strength 54 is from the SSD (page 25). Crew 250 and 50 boarding parties come from the Master Ship Chart (the SSD sheet draws 300 crew boxes).
  - The map token and 3D model are the Battle Station's (no Starbase drawing yet).
  - SG8: rotation rate is fixed at 4 (the player could choose, C3.71); the flagship command limit, drone speed agreement (SG8.432), refit agreement (SG8.44 beyond the base's own refits), the two-race alliance (SG8.63), the balance options SG8.71 to SG8.73 (swap ships, add ships to the base's side) and year selection are not built. The computer base fires everything it can; it has not been tuned (a Gorn or Romulan base with 12 plasma torpedoes kills a lone flagship quickly).
- **v175 scenarios: what was not built and why.**
  - SG8 Assault on a Starbase: the real Starbase and the SG8.61 fleets were built in v180 (see the Starbase entry below). Attackers still always enter from the west edge at speed 10 (the rules let the player choose any edge or two adjacent edges and the speed).
  - SG9 A Very Special Ally (built v198, simplified): you and a computer cruiser each gather research points on a Space Amoeba or Cosmic Cloud (chosen at random; the Moray Eel and Planet Crusher have no lab research in this game, so they are not used). Per-ship points, the shared hidden S6.1 draw (SG9.46), the communication roll (SG9.47) and control (SG9.48) are built. Not built: you cannot steer the monster yourself (the game flies a controlled monster at the other ship and keeps it away from yours); S6.1 results 1, 2 and 4 are noted but their means (suicide shuttle, tractor, probe) do not exist against monsters; the amoeba does not divide in this scenario; the year choice (Y168 assumed), Commander's Option Items, SG9.6 variations (third player, referee, asteroid field) and SG9.7 balance options; the monster is not shown as controlled on the map, only in the log; the computer stays about 3 hexes from the monster until it has 275 points (so its SG9.47 roll is better by 3) and then fights normally; it never shoots the monster (damage on it worsens the roll, SG9.47). Rule: if the controller is destroyed the monster should be kept by a shuttle (SG9.46); the game has no shuttles, so it goes back to wandering.
  - SH2 The Surprise Reversed: "WB+" is flown as a plain WB (no WB refit exists in this game). The Neutral Zone is a straight dashed line approximating hexes 0126 to 4205. Not enforced: half boarding parties, fire control that cannot be turned off, tractors and transporters while surprised (only the energy allocation is restricted). The "fired" trigger counts any Federation shot (not a launched drone that has not hit yet). The CC's special drones (SH2.432) and the optional MRS shuttles are not offered.
  - SH3 The Coming of the Meteor: the meteor cannot be shot at, so SH3.47 (400 points of damage break it into fragments, and the fragment victory results) is not built; the Klingon withdrawal declaration (SH3.48) is not built either (the computer never makes it). The meteor is a marker, not a moon hex: ships can fly through it only by being destroyed (SH3.45). Towing needs the tractor option switched on, which the scenario does for you.
  - SH4 Cruise Drones: the second-player option (SH4.1) and the F5's special drones (SH4.431, SH4.432) are not built. The freighter counts as lost if it is dead in space as well as destroyed. The freighter is flown straight at the 42xx column and never dodges.
- Fighters (v174) are the Kzinti AAS only: no rearming or repair aboard (J4.8), no dogfights (J7), fighters fire only at ships, the computer flies all fighters, and a computer carrier never slows to recover them. The strike carrier (CVS) and the small auxiliary carrier (AxCVL) are built (v191) but use the AAS: the Basic Set rules tell you to ignore Module J and use the AAS in place of the TAAS/TADSC printed on the CVS SSD. The SH5 scenario (v196) has its own simple deck-crew rule (SH5.45); the general fighter servicing rules (J4.8 rearming, repair) are still not built.
- SG3 (v174): the Tholian 2xPC lists, the third-player option and SG3.64 modules/minefields are not built.
- Not yet tested in a long game: the type-G rack anti-drone firing against real drone attacks (v174 tug block).
- Commander's Option Items (S3.2) built v188 for extra boarding parties, type-I drones and ADD rounds. Not built: transporter bombs (M3.1), NSM, web-anchor asteroids, extra UIM purchase (use the UIM refits), 2-seat fighters, EW pods, extra deck crews, drone type replacements and speed/range upgrades (the game has one global drone type), the 30% limit with D%, fighters counted in the 20% base, and the computer buying options. Extra drones are spread over the racks as reloads.
- Ally and fleet AI: SG8 fleets of 10 to 11 ships run (v180); SG8 is the largest fleet in the game. Reinforcement arrival was built for SG3 in v174 (`sg3Rein`).
- See `docs/scenario-matrix.md` and `docs/rules-coverage-audit.md` for the full lists.

## Ships in the Advanced Missions SSD book (2014) that are not in the game

Not planned yet; this is the inventory (taken from the book's table of contents, v190). The book page is the printed page number; the PDF page is one higher. Built: the Federation (New) Light Cruiser (R2.18, page 36) and the Federation Frigate (R2.25, page 43, v201). Ships in other books that are also missing (Gorn Battlecruiser R6.19, Kzinti Strike Carrier CVS R5.7, Kzinti Aegis Frigate AFF R5.20A, Small Auxiliary Carrier AxCVL R1.13) are listed under the scenario items above. "Needs" names the rules or systems that must exist before the ship is worth adding; ships with no entry need only the SSD to be read.

**General units**
- R1.8 Armed Priority Transport (p2), R1.9 Free Trader (p3), R1.10 Fleet Repair Dock (p4; needs docking, C13, and repair rules), R1.11 Federation Express (p5), R1.23 Large Ore Carrier (p8).
- R1.12A Small and R1.12B Large Mine-laying Freighter (p6, p7; need mine laying M9).
- R1.14 Ground Based Phaser-4 and Fusion Beam (p9) and the planetary defense systems R1.14+15: Disruptor (p10), Plasma (p11), Drone (p12), Phaser-2 (p13), Plasma-F (p14), Photon (p15), Hydran (p16); need ground installations on planets and fusion beams (E8).
- R1.20 Small Drone-, Phaser-, Plasma- and Disruptor-Armed Freighters (p17 to p20) and R1.21 Large Drone-, Phaser-, Plasma- and Disruptor-Armed Freighters (p21 to p24).
- R1.22 Monitor (p25) and its Tables and Pallets (p26).
- R1.7 Kzinti Large (p27) and Small (p28), Romulan Large (p29) and Small (p30), Tholian Large (p31) and Small (p32) Q-ships. The game uses the Federation, Klingon and Gorn Q-ships for these races (R1.7A); the real SSDs are here.

**Federation**
- R2.12 Police Cutter (p33), R2.16 Galactic Survey Cruiser (p34), R2.17 Improved Dreadnought (p35), R2.19 New Scout Cruiser (p37), R2.20 New Escort Cruiser (p38), R2.21 Minesweeper (p39) and R2.30 New Minesweeper (p48; need mine sweeping with ships, M8.3), R2.31 Commando Cruiser (p40), R2.26 Improved Frigate (p44), R2.27 Destroyer Leader (p45), R2.28 Guided Weapons Destroyer (p46), R2.41 Escort Frigate (p49).
- R2.29 Strike Carrier (p47), R2.22 Tug with Heavy Carrier Pod (p41) and Carrier Pod, independent (p42); need more fighters (J) and carrier operations.
- R2.8 and R2.9 Tug with Starliner Pod (p50): the tug and the Starliner pod already exist (G14); this page is the combined SSD.

**Klingon**
- R3.8 D7A Stasis Battlecruiser (p51) and R3.24 D5A Stasis Cruiser (p64): need the stasis field generator.
- R3.17 B10 Battleship (p61), R3.23 D5 War Cruiser (p63), R3.31 D7C Command Cruiser (p68), R3.18 E3 Escort (p59), R3.19 G2 Police Gunboat (p60), R3.20 F5S Scout (p62), R3.34 F5C Frigate Leader (p71), R3.27 F5M Minehunter (p67; mines).
- R3.21 D6V Carrier (p65), R3.26 E3E Carrier Escort (p66), R3.16 Carrier-Tug (p58); need Klingon fighters and carrier operations.
- R3.32 D6D Drone Cruiser (p69), R3.35 F5D Drone Frigate (p72); need more drone racks and drone types.
- R3.33 D6M Mauler Cruiser (p70); needs the mauler (E7).
- R3.9 Fleet Tug (p53), R3.10 Transport Tug (p54), R3.12 Transport Tug with Power Boost Pods (p55), R3.13 Fleet Tug with P-T3 Troop Pods (p56), R3.14 Battle Tug (p57), R3.11 to R3.15 Pods (p52); tugs and pods exist for the Federation only (G14).

**Romulan**
- R4.6 Condor Dreadnought (p73), R4.40 K9R Dreadnought (p97), R4.35 K7R Battlecruiser (p91), R4.32 KRC Command Cruiser (p89), R4.39 King Eagle Command Cruiser (p96), R4.37 KillerHawk-K Super-Heavy Cruiser (p93), R4.38 FireHawk-A (p94) and FireHawk-K (p95) Heavy Cruisers, R4.14 SparrowHawk-A Light Cruiser (p79), R4.21 SkyHawk-A Destroyer (p83), R4.10 K4R Escort (p76); the SparrowHawk, SkyHawk, FireHawk and KillerHawk ships are sublight or need the later Romulan power systems (check each SSD).
- R4.41 Snipe-S+ Improved Sublight Frigate (p98), R4.42 Snipe-A Frigate (p99), R4.43 Snipe-B Battle Frigate (p100).
- Scouts: R4.11 K5S (p77), R4.12 Scout Eagle (p78), R4.16 SparrowHawk-C Owl (p80), R4.26 SkyHawk-F (p85); need scout functions (G24).
- Minesweepers and maulers: R4.8 Pelican (p74), R4.17 SparrowHawk-D (p81), R4.24 SkyHawk-D (p84), R4.9 Falcon Mauler (p75), R4.19 SparrowHawk-F Mauler (p82), R4.36 KRM Mauler Cruiser (p92); need mines and the mauler.
- Transports: R4.28 SkyHawk-H Cargo Transport (p86), R4.30 Freight Eagle (p87), R4.31 SparrowHawk-H Cargo Transport (p88), R4.33 KRT Transport (p90).

**Kzinti**
- R5.9 Light Carrier (p101), R5.10 Escort Carrier (p102), R5.14 Transport Tug with Carrier Pods (p105); need fighters and carrier operations (the CV exists).
- R5.19 Medium Cruiser (p108), R5.28 Medium Escort Cruiser (p111), R5.23 Drone Frigate (p110), R5.18 Scout Frigate (p107; scout functions), R5.21 Small Minesweeper (p109; mines).
- R5.12 Transport Tug (p103), R5.12 and R5.16 Transport Tug with Self-Defense Pods (p106), R5.13 to R5.17 Pods (p104).
- R5.F Kzinti Fighters (p112): the AAS is built; the other fighter types on this page are not.

**Gorn**
- R6.11 Dreadnought (p117), R6.12 Heavy Destroyer (p118), R6.17 Battle Destroyer (p121), R6.18 Command Cruiser (p122), R6.13 Scout (p119) and R6.10 Large Scout (p116; scout functions), R6.15 Minesweeper (p120; mines).
- R6.5 Fleet Tug (p113), R6.5 and R6.8 Fleet Tug with Battle Pod (p115), R6.5 and R6.7 with Troop Pod (p123), R6.5 and R6.9 with Starliner Pod (p124), R6.6 to R6.9 Pods (p114).

**Tholian**
- R7.4 Destroyer (p125), R7.5 Dreadnought (p126), R7.6 Cruiser (p127), R7.15 Command Cruiser (p132), R7.17 TK5 Destroyer (p134), R7.19 War Cruiser (p136), R7.20 Heavy Cruiser (p137), R7.11 Cargo Patrol Corvette (p129), R7.16 Disruptor-Armed Patrol Corvette (p133), C14.211 Patrol Corvette Pinwheel (p138; needs the pinwheel maneuver, C14).
- R7.10 Web Tender (p128; web, G10, with the tender's extra generators), R7.12 Scout (p130; scout functions), R7.13 Minesweeper (p131; mines), R7.18 Repair Ship (p135; repair and docking rules).

**Orion**
- R8.3 Heavy Cruiser (p139), R8.4 Salvage Cruiser (p140), R8.5 Slaver (p141), R8.7 Light Raider (p142), R8.12 Free Trader (p143), R8.13 Battle Raider (p144). All use the Orion option-mount system (G15.4), which is built for the Raider Cruiser only.

**Rules that several of these ships wait on:** scout functions (G24), mines and minesweeping with ships (M8.3, M9), the mauler and other direct-fire weapons (E7 and up), the stasis field generator, fighters and carrier operations (J4.8 rearming, deck crews), docking (C13) and repair ships, more tugs and pods, and the pinwheel (C14).

## v191 Basic Set ship gaps
- Aegis (D13) is not modelled on the Kzinti aegis frigate (AFF, R5.20A) or the limited aegis of the EFF: the D13 body text is in Module J, which is not supplied. The AFF flies as a frigate with its two type-C racks, ADD-12 (three ADD boxes) and extra Ph-3 and Ph-1 groups. Its two deck crews are not modelled.
- Gorn battlecruiser (R6.19): the sabot refit (RFTODO) is closed as unsupported (v198): the supplied text has only the FP11.0 blurb (speed 40, moves twice on some impulses, extra hexes not deducted from the warhead); the real rules, its power cost and the movement impulses are in Module R10, which is not supplied. The Gorn CA 'plus' refit was corrected in v191 (swivel plasma-S only; the earlier build wrongly added Ph-3 and plasma-F boxes).
- Kzinti strike carrier (CVS, R5.7): flies the 12 AAS (Basic Set tells you to use the AAS in place of the TAAS-E / TADSC printed on the SSD). Real TAAS-E / TADSC stats (2 x Ph-3 FA, speed 15, BPV 11/12) are not used. Drone racks are four type-A until the Y175 refit (two B, two C, ADD 12).
- Small auxiliary carrier (AxCVL, R1.13): only the Kzinti weapon fit is built (two Ph-1 360 degrees, two ADD). The 100 spaces of drone storage are not modelled; BPV is 75 with fighters (the fighters switch on) and 50 without. Other empires' weapon fits are not built. Fighters controlling seeking weapons (twice sensor rating) are not modelled for it.

## SH5 (v196): what was not built
- You can only fly the Klingon F5; the Kzinti side is always the computer. The computer carrier launches fighters as in the other scenarios (once the F5 is within 16 hexes) and does not use the admin shuttles as fighters (SH5.8 tactics hint) or the second player options.
- Fighters never disengage (SH5.41 allows separation); if the carrier leaves the map the scenario goes on until the F5 leaves, is destroyed, or turn 10 ends. Fighters aboard a destroyed carrier count as destroyed; fighters aboard a carrier that disengages count as saved.
- Commander's Option Items for the F5 (SH5.431, SH5.432: special drones), the SH5.6 and SH5.7 variations (D6/D7 and CV, E4, Q-ship, R3.R1 refit) and the Y166 year setting are not offered; the setup menu lets you change ships, but the scenario text and victory conditions assume the F5 and the AxCVL.
- "Crippling the Klingon and forcing him to disengage" is judged by the S2.41 crippled test at the moment the F5 leaves. The carrier's capture (amazing victory) is judged by the existing capture code.

## v201 results
- Type-G rack (FD3.7) long-game test: BT, BP and TUG with the gad refit against a Kzinti strike cruiser and a Klingon D7, 4 to 53 turns, no script errors, no negative ammo; the 16 anti-drones in each rack are used up and the rack then stays empty (no further reloads, as the rule says). Closed.
- SG9 hand steering built (see above).
- Federation Frigate (R2.25) added from the Advanced Missions book page 43: BPV 71, Y127, turn mode B, breakdown 5-6, shield cost 1/2+1/2, life support 1/2, six shields of 18, two photons (forward arc), three Ph-1 (FH, left side, right side), two Ph-3 (left side, right side), 12 warp boxes, 3 impulse, 16 crew units, 6 boarding parties, 5 probes, explosion 8. It has no refits in the book. The 3D model and silhouette reuse the destroyer's. Box counts match the ship's system totals.
- v202: asteroid warning on the turn buttons and preview arrow (user request after play test). The shading and rules text were left as they are.
- v203: proximity box moved below the overload entry and greyed when unavailable; enhancements shown on the ship sheet weapon table (user request).
- v204: energy allocation weapon rows with a set state open by default (user request).
- v205: weapon rows open by default only when enhanced (overload, proximity, enveloping, shotgun, downloaded), not for plain armed state (user correction).


## v206 additions
- Built: D9.7 continuous damage repair (core rule; see rules-coverage-audit section 16).
- New backlog items from the Standard-Game audit (rules the rulebook counts as core that the game lacks): shuttlecraft operations (J1, J2, suicide shuttles F4.23, ADD at shuttles E5.31, D7.6), Klingon mutiny (G6.2 to G6.6), rolling weapon status (S4.2), mine laying (M2.1) and transporter bombs (M3), ballistic targeting (F4.1 to F4.3). Shuttles are the biggest. Not started: the owner asked to hold new features during play testing; these need a go-ahead and order.
- To confirm: planet landing (P2.4, P2.8) is unmarked in the text but default off.

## v207 additions (shuttles)
- Built: J1/J2 administrative shuttles (combat and suicide), see rules-coverage-audit section 17.
- Backlog: J1.62 tractor landing, J1.63 enemy landing and capture (D7.6), J1.64-J1.66 overcrowding and crash landing, J1.7 shuttles left behind, J2.212 monster information from shuttles (SG9), J2.226-J2.228 dummy/inert/bay explosion for suicide shuttles, J2.214 cargo, J1.85 economic BPV, J5 warp booster packs, shuttles for carriers and starbases, a human-controlled shuttle (today the computer flies yours).

## v208 (wild weasels, marked-rules audit)
- Built: J3 wild weasels as an Advanced switch (off by default). See rules-coverage-audit section 18 for what is simplified or not built.
- Open (marked rules, not built): G6 mutiny, C13 docking, C14 pinwheel, D6.4 non-violent combat, G4.2 labs, G7.8, D7.6, D7.7, C6.55 tumbling, C1.32 pre-plotted movement, C3.8 directed turns.
- Open (standard, older): M2.1 mine laying / M3 transporter bombs (not Basic scenario play; wait for mine-laying ships). S4.2, F4 and P2.4/P2.8 were closed in v211.

## v209 (seven marked rules)
- Built as switches (off by default): C6.55 tumbling, D6.4 non-violent combat, D7.7 preventing self-destruction, G4.2 labs identify seeking weapons, D7.6/G7.8 capturing shuttles, C3.8 directed turn modes, C1.32 pre-plotted movement (basic). Detail and omissions in rules-coverage-audit section 19.
- Open from these: pursuit/evasion/station-keeping plots (C1.322), half-turn and segmented plotting, plot levels other than C1; J1.62 tractor landing of your own shuttles, J1.63-J1.65 enemy landing and crash landing; C3.89; G22.74 weapons officer on NVC; tumbling into an atmosphere without a surface (C6.556).
- Still the last three marked rules: G6 mutiny, C13 docking, C14 pinwheel (v210).

## v210 (G6, C13, C14 built as switches)
- Built: G6 Klingon security stations and mutiny, C13 docking (external to bases and ships), C14 Tholian pinwheel. See rules-coverage-audit section 20 for what each does and what is not built.
- Open from these: G6.5 recapture of a mutinous ship, G6.42 boom separation (needs G12), G6.25 owner option; C13 internal docking (starbase modules, repair docks), power and crew transfers, forced docking, docked-ship movement, cloak, D21 escape; C14 impulse movement, the two-turn forming procedure, pooled energy and tracks, the PF pinwheel, computer forming.
- Next: second full coverage pass of the Captain's Basic Set (task: S4.2 weapon status roll, M2.1 mine laying / M3 transporter bombs, F4 ballistic targeting, P2.4/P2.8 default, and the open items of v207 to v210).

## v211 (second coverage pass)
- Built: S4.2 weapons status roll (optional switch), F4 ballistic targeting for drones and plasma (standard), S2.274 stalemate (standard); P2.4/P2.8 planet landing now on by default. See rules-coverage-audit section 21.
- Open from these: S4.32 free photon overloads at WS-III, S4.2 war-zone and scout modifiers; F4.22 ground targets, F4.3 type-IIIXX drones, F4.4 scatter-packs, F4.5 dragged off course, computer ballistic launches; S2.272/S2.273 as true disengagement and retreat (scored as a stalemate now); S5.4 advanced local conditions charts A to C; S6.3/S6.4 incomplete and repeat engagements; F3.5 control transfers; Cadet's Game (built in v212).
- Next: ask the user which of these to build, or move to the Advanced Missions ship inventory.

## v212 (the Cadet's Game)
- Built: A4.1 to A4.3 as seven selectable steps of the Duel (see rules-coverage-audit section 22). A4.4 is the ordinary game.
- Open: none of the Cadet steps is scored differently (Standard victory conditions, as the Duel); the computer plays each step with its normal AI.

## v213 (Cadet's Tutorial)
- Built: the guided Cadet's Tutorial (menu, call-outs, end-of-section card). See rules-coverage-audit section 23.
- Open: more call-outs (for example one per rule the A4 reading lists name, as a checklist), pausing a move to show a call-out, a tutorial for the Standard game rules after A4.4.

## v214
- Interface: Mission box spacing (description height now automatic).

## v215
- Interface: Cadet's Tutorial button beside Start, always visible.

## v216
- Interface: rule pop-ups appear above the tutorial call-outs.

## v217
- Interface: map background is now a star field.

## v218
- Interface: Match history keeps the full log of the last 8 games in this browser (a game file opened from a PC has no saved database), so Copy log shows in its rows.
- Checked (no change): the Klingon D7 disruptor and Phaser-2 charts, overload range rules, DERFACS/UIM and D7 arcs match the rulebook. The computer D7 hits 100% of phaser shots only because Ph-2 cannot miss at range 3 or less.
- Open: debrief rewrite (D7-specific, turn-based advice); C9 BPV 205 in the game vs 213 on the Master Ship Chart (SSD value not yet checked); D7 shield box counts not re-checked.

## v219
- Debrief rewritten from the game's own records: a turn-by-turn table (range, speeds, damage dealt and taken, rear damage, hits), the worst turn, turning tempo against the enemy's turn mode (C3.1, TM chart), the range bands where you won and lost the exchange, and energy paid for but never used (charged disruptors, held photons). Advice is gated on the rules in force.
- Open: rear damage by turn needs shield volleys, which are not saved in the match history, so games opened from history show the table without the rear column; no per-weapon arc analysis; the debrief does not yet explain WHY a weapon could not fire at a given impulse.

## v220
- Debrief: the worst-turn finding now says how many impulses inside range 8 you could not fire and why (arcs, photons not armed, capacitor, range), recorded per turn.
- Closed by checking the SSD book: the C9 BPV of 205 is the printed Point Value on the C9 SSD (page 27), so the game is right; the Master Ship Chart's 213 is a different figure and is not used. D7 shield boxes (30/22/15/13/15/22 base; B refit adds 7, 9, 7 to #3, #4, #5 giving 22 each) match the SSD.
- Correction to the v219 note: games saved from v219 on keep the rear-damage column in Match history (the debrief is stored whole). Only games saved before v219 lack the turn table.
- Open: per-weapon arc analysis in the debrief.

## v221
- Debrief: per-weapon arc analysis. Inside range 8 the game records where the enemy stood relative to your heading and, for each of your weapons, how often it was inside that weapon's firing arc. The debrief names weapon groups that bore on the enemy on under 45% of close impulses (with each weapon's arcs and percentage) and says how to turn to bring them to bear. Match history keeps it (`coach.wa`); older saved games show the earlier debrief.
- S4.32 built: at WS-III (WS roll result, or a scenario that starts a ship at WS-III) with overloads in force, each photon tube starts with 2 free overload points. Not built: the player choosing how the free points are split between tubes; the computer gets one standard overload per tube.
- Still open (kept on purpose): everything under "Closed" above stays closed (text not supplied or no effect in a solo game); Advanced Missions SSD ships one at a time; S4.2 war-zone and scout modifiers; S2.272/S2.273 as true disengagement; F3.5 control transfers; the rules re-check against both rulebooks.

## v222
- Full rules re-check done against the SSD data tables (all ship pages read).
- Fixed: nine size-4 frigate-class ships (DD, F5, E4, K5R, KFF, GDD, TPC, TPP, GDF; SC/EFF/AFF inherit) now use life support 1/2 and shield cost 1/2+1/2 as printed (B3.3, D3.2).
- Fixed: Large Freighter size class 3 -> 4; Battle Station life support 1 -> 1+1/2.
- DN, C8, C9 keep LS 2 as printed on their SSDs (differs from the B3.3 chart's 1.5; SSD is the authority).
- Still open: H7 reserve power, H2.5/H3.5 emergency warp/impulse, D5.54/D5.55 blocking explosions, E5.3 ADD alternative targets, S2.13 tugs/pods BPV, S4.33 special cases (text not yet read).

## v223
- Remaining rule items read from the Basic Set text and built where they apply to a solo game.
- Built: H7.49/H7.48A high energy turn paid from reserve warp power (button works with no HET allocated); H7.6 contingent allocation for HETs (part paid in Energy Allocation, rest from reserve warp when made, lost if unused); H7.342/H7.344 reserve reinforcement after damage (1 energy per point on a shield that is up, 2 per point on a down shield; before it was always 2 per point and never on a down shield); D5.55/G10.72 web reduces a blast entering a web hex; S2.272 and S2.273 as real disengagements (25% to the other side); S4.22 war-zone switch and scout-fleet bonus; E5.31 ADD fired at enemy shuttles, fighters and suicide shuttles (die roll damage).
- Checked, nothing to build: H2.5/H3.5 emergency warp/impulse (only usable once a ship separates, G12 not built); D5.54 (no plotted movement to hold back); D5.55 planets (a planet cannot lie between a blast and a unit in the next hex); E5.32 (ADD cannot hurt ships); S2.13/G14.114 (the Battle Tug uses its listed 168; tug plus cargo or Starliner pod refits add their BPV); S4.33 (it only points to other rules).
- Not built, with reason: H7.6 contingent allocation for anything except HETs (EM, weapons, fractional reinforcement); F3.5 control transfer (needs player-controlled allies that can qualify for control, F3.3); G6.5 recapture of a mutinous ship (captured ships leave the battle at once in this game, so there is nothing to board or crew).
- Open: Advanced Missions ships (on request).
