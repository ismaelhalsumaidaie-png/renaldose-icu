/* RenalDose ICU - antimicrobial renal dose table.
 * Written in our own words from open sources only (FDA labels, open guidelines, open-access papers).
 * Every row names its source. Nothing here is copied from Lexicomp, Micromedex, UpToDate,
 * Sanford or the Renal Drug Handbook.
 *
 * STATUS: pending clinical pharmacist review. Numbers were read from the sources through a
 * text-extraction tool; each one must be checked against the source before team use.
 *
 * Band format: [lowest CrCl, highest CrCl] in whole mL/min, both ends included (null = no upper end).
 * When a drug has "cols", each band row gives one cell per column (one per usual regimen).
 */
window.TABLE_VERSION = '2026-12-26 draft 1';
window.TABLE_REVIEWED = false; // set true only after the clinical pharmacist signs off

window.SRC = {
  LI20: { t: 'Li L, Li X, Xia Y, et al. Recommendation of antimicrobial dosing optimization during continuous renal replacement therapy. Front Pharmacol 2020;11:786 (PMC7273837)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7273837', d: '2020' },
  JANG20: { t: 'Jang SM, Infante S, Abdi Pour A. Drug dosing considerations in critically ill patients receiving CRRT. Pharmacy (Basel) 2020;8(1):18, Table 2, authors\' column (PMC7151686)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7151686/', d: '2020' },
  PIS19: { t: 'Pistolesi V, Morabito S, Di Mario F, et al. A guide to understanding antimicrobial drug dosing in critically ill patients on renal replacement therapy. Antimicrob Agents Chemother 2019;63(8):e00583-19, Table 3 (PMC6658763)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6658763', d: '2019' },
  UNMC23: { t: 'Nebraska Medicine / UNMC Antimicrobial Stewardship. Renal dose adjustment guidelines for antimicrobials, CRRT/PIRRT (institutional guideline, not peer reviewed)', u: 'https://www.unmc.edu/intmed/_documents/id/asp/final_crrt_pirrt_abxrecommendations_2023.pdf', d: 'Jan 2023' },
  RYB20: { t: 'Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious MRSA infections: revised consensus guideline (ASHP/IDSA/PIDS/SIDP). Am J Health Syst Pharm 2020;77(11):835-864', u: 'https://academic.oup.com/ajhp/article/77/11/835/5810200', d: '2020' },
  TSU19: { t: 'Tsuji BT, et al. International consensus guidelines for the optimal use of the polymyxins. Pharmacotherapy 2019;39(1):10-39 (PMC7437259)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7437259', d: '2019' },
  IDSA16: { t: 'Pappas PG, et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis 2016;62(4):e1-e50 (PMC4725385)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4725385', d: '2016' },
  KIS15: { t: 'Kiser TH, et al. Evaluation of SBECD accumulation and voriconazole pharmacokinetics in critically ill patients undergoing CRRT. Crit Care 2015 (PMC4338618)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4338618', d: '2015' },
  PAT11: { t: 'Patel K, Roberts JA, Lipman J, et al. Population pharmacokinetics of fluconazole in critically ill patients receiving CVVHDF. Antimicrob Agents Chemother 2011;55(12):5868-73 (PMC3232768)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3232768', d: '2011' },
  SOR23: { t: 'Soriano A, Honore PM, Puerta-Alcalde P, et al. Invasive candidiasis: current clinical challenges and unmet needs in adult populations. J Antimicrob Chemother 2023;78(7):1569-85 (PMC10320127)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10320127', d: '2023' },
  NAY10: { t: 'Nayak-Rao S. Aminoglycoside use in renal failure. 2010 (PMC2966976)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2966976', d: '2010' },
  NIC95: { t: 'Nicolau DP, et al. Experience with a once-daily aminoglycoside program administered to 2,184 adult patients. Antimicrob Agents Chemother 1995;39(3):650-5 (PMC162599)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC162599', d: '1995' },
  HE22: { t: 'He S, Cheng Z, Xie F. Population pharmacokinetics and dosing optimization of gentamicin in critically ill patients undergoing CRRT. Drug Des Devel Ther 2022;16:13-22 (PMC8747548)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8747548', d: '2022' },
  PET13: { t: 'Petejova N, et al. Pharmacokinetics of gentamicin and vancomycin during CVVH in septic AKI. 2013 (PMC3643065)', u: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3643065/', d: '2013' },
  WEN17: { t: 'Wenzler E, et al. Pharmacokinetics and dialytic clearance of ceftazidime-avibactam in a critically ill patient on CVVH. Antimicrob Agents Chemother 2017;61(7):e00464-17 (PMC5487628)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5487628', d: '2017' },
  ZHA22: { t: 'Zhang XS, et al. Ceftazidime-avibactam off-label dose regimens in patients with continuous or intermittent venovenous hemodialysis: two case reports. Infect Dis Ther 2022;11(6):2311-9 (PMC9669261)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9669261', d: '2022' },

  // FDA labels
  L_MERO: { t: 'MERREM IV (meropenem) US prescribing information, Pfizer', u: 'https://labeling.pfizer.com/ShowLabeling.aspx?id=9318', d: 'Revised 5/2025' },
  L_IMI: { t: 'Imipenem and cilastatin for injection, Fresenius Kabi (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6ab0ca9e-9a79-4cab-9f09-470eda06952e', d: 'Revised 3/2022' },
  L_TZP: { t: 'ZOSYN (piperacillin-tazobactam) in Galaxy containers, Baxter (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8db6bd91-2106-4bfd-8cc8-38aaf1e18d17', d: 'Revised 5/2026' },
  L_FEP: { t: 'MAXIPIME (cefepime) US prescribing information, Pfizer', u: 'https://labeling.pfizer.com/ShowLabeling.aspx?id=4383', d: 'Revised 8/2021' },
  L_CAZ: { t: 'TAZICEF (ceftazidime), Hospira (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1ab5ae3e-e303-4499-4c89-472d7cc1e46c', d: 'Revised 3/2022' },
  L_CZA: { t: 'AVYCAZ (ceftazidime-avibactam) US prescribing information, AbbVie', u: 'https://www.rxabbvie.com/pdf/avycaz_pi.pdf', d: 'Revised 4/2025' },
  L_CRO: { t: 'Ceftriaxone sodium for injection, Hospira (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19141ccd-e66c-49a2-a794-0616028495a7', d: 'Revised 3/2022' },
  L_SAM: { t: 'UNASYN (ampicillin-sulbactam), Pfizer (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=12eeb72a-403d-41be-bae4-4cb930862884', d: 'Revised 11/2025' },
  L_LEV: { t: 'Levofloxacin injection, Gland Pharma (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ba69722b-d7f2-4519-8a63-9ee91294c499', d: 'Revised 9/2024' },
  L_CIP: { t: 'CIPRO IV (ciprofloxacin) injection, FDA label', u: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/019847Orig1s063lbl.pdf', d: 'Revised 3/2022' },
  L_MTZ: { t: 'Metronidazole injection USP, Baxter, FDA label', u: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/018657s036lbl.pdf', d: 'Revised 12/2017' },
  L_AZM: { t: 'ZITHROMAX (azithromycin) for injection, Pfizer', u: 'https://labeling.pfizer.com/showlabeling.aspx?id=513', d: 'Revised 7/2026' },
  L_LZD: { t: 'ZYVOX (linezolid), Pfizer', u: 'https://labeling.pfizer.com/ShowLabeling.aspx?id=649', d: 'Revised 10/2026' },
  L_TGC: { t: 'TYGACIL (tigecycline), Pfizer (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2ccdb48e-c14a-4eeb-348c-4920ccfd7465', d: 'Revised 3/2025' },
  L_VAN: { t: 'Vancomycin injection (Galaxy), Baxter, FDA label', u: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050671s043lbl.pdf', d: 'Revised 6/2026' },
  L_VAN2: { t: 'Vancomycin hydrochloride for injection, Hospira / Pfizer', u: 'https://labeling.pfizer.com/ShowLabeling.aspx?id=4643', d: 'Revised 10/2021' },
  L_AMK: { t: 'Amikacin sulfate injection, Qilu (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=20fa61ef-11e2-4d01-82ea-b5412cefaead', d: 'Revised 9/2023' },
  L_GEN: { t: 'Gentamicin sulfate injection, Fresenius Kabi (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=84f6eb1c-a287-489a-8c3e-aa5954cf1992', d: 'Revised 10/2023' },
  L_CMS: { t: 'Colistimethate for injection, Xellia (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ec7dc90-825c-422e-9f4b-c8ace9d93af5', d: 'March 2026' },
  L_PMB: { t: 'Polymyxin B for injection, Hikma (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=18daf0d1-b6f5-46f4-ab2f-01a594f3959c', d: 'Revised 9/2020' },
  L_SXT: { t: 'BACTRIM (sulfamethoxazole and trimethoprim) injection, Sun Pharma, FDA label', u: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/018374s029lbl.pdf', d: 'Revised 2/2025' },
  L_FLU: { t: 'Fluconazole in sodium chloride injection, Baxter (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cd24a261-9c15-42b4-8040-89d2dbda174e', d: 'Revised 4/2024' },
  L_VOR: { t: 'VFEND (voriconazole), Pfizer (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08d08721-1f4c-478a-8abf-d9c402d50553', d: 'Revised 2/2026' },
  L_CAS: { t: 'CANCIDAS (caspofungin) US prescribing information, Merck', u: 'https://www.merck.com/product/usa/pi_circulars/c/cancidas/cancidas_pi.pdf', d: 'Revised 5/2022' },
  L_MCF: { t: 'MYCAMINE (micafungin) US prescribing information, Astellas', u: 'https://www.astellas.com/us/system/files/mycamine.pdf', d: 'Revised 7/2020' },
  L_LAMB: { t: 'AmBisome (liposomal amphotericin B) US prescribing information', u: 'https://www.gilead.com/-/media/files/pdfs/medicines/other/ambisome/ambisome_pi.pdf', d: 'Revised 7/2020' },
  L_ACV: { t: 'Acyclovir sodium injection, Zydus (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=69a98000-adef-4323-89a7-09e035a257d4', d: 'Revised 6/2021' },
  L_GCV: { t: 'Ganciclovir for injection, Hikma (DailyMed)', u: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f8219ca-6780-4131-8962-9c3fdd0a84dd', d: 'Revised 2/2025' }
};

window.DRUGS = [
/* ---------------- Carbapenems ---------------- */
{ id: 'meropenem', name: 'Meropenem', cls: 'Carbapenem', src: 'L_MERO',
  usual: ['cSSSI: 500 mg IV q8h', 'cSSSI with P. aeruginosa, or cIAI: 1 g IV q8h'],
  cols: ['500 mg q8h', '1 g q8h'],
  bands: [
    [51, null, ['500 mg q8h', '1 g q8h']],
    [26, 50, ['500 mg q12h', '1 g q12h']],
    [10, 25, ['250 mg q12h', '500 mg q12h'], 'one-half of the usual dose every 12 hours'],
    [0, 9, ['250 mg q24h', '500 mg q24h'], 'one-half of the usual dose every 24 hours']
  ],
  ihd: { dose: 'No label dose: the label says information in hemodialysis is inadequate. Meropenem is removed by hemodialysis.', src: 'L_MERO', warn: true },
  pd: { dose: 'No label dose: information in peritoneal dialysis is inadequate.', src: 'L_MERO', warn: true },
  crrt: [
    { dose: '1 g q8-12h', cond: 'Effluent 25 mL/kg/h (review recommendation)', src: 'JANG20' },
    { dose: '1 g q12h (MIC up to 1 mg/L)', cond: 'CVVH, ultrafiltration about 22 mL/kg/h', src: 'LI20' },
    { dose: '1 g q8h', cond: 'CVVH or CVVHD at 35 mL/kg/h, or CVVH 4 L/h or more', src: 'LI20' },
    { dose: '500 mg q8h (MIC up to 4 mg/L)', cond: 'CVVHDF, ultrafiltration 2 L/h + dialysate 1 L/h', src: 'LI20' }
  ],
  crrtSummary: '1 g q8-12h; q8h at higher effluent (about 30-35 mL/kg/h or more)',
  notes: ['Seizures and other CNS effects are reported, more with renal impairment (label).',
          'Higher ICU regimens (for example 2 g q8h extended infusion for resistant organisms or meningitis) are outside this label and are not in the table yet.']
},
{ id: 'imipenem', name: 'Imipenem-cilastatin', cls: 'Carbapenem', src: 'L_IMI',
  usual: ['Susceptible organism: 500 mg q6h or 1 g q8h', 'Intermediate susceptibility: 1 g q6h', 'Maximum 4 g/day'],
  cols: ['500 mg q6h', '1 g q8h', '1 g q6h (intermediate)'],
  bands: [
    [90, null, ['500 mg q6h', '1 g q8h', '1 g q6h']],
    [60, 89, ['400 mg q6h', '500 mg q6h', '750 mg q8h']],
    [30, 59, ['300 mg q6h', '500 mg q8h', '500 mg q6h']],
    [15, 29, ['200 mg q6h', '500 mg q12h', '500 mg q12h']],
    [0, 14, ['Do not give unless hemodialysis starts within 48 h', 'Do not give unless hemodialysis starts within 48 h', 'Do not give unless hemodialysis starts within 48 h']]
  ],
  ihd: { dose: 'Use the CrCl 15-29 row. Give after hemodialysis, with dose intervals timed from the end of the session. Use only when the benefit outweighs the seizure risk.', src: 'L_IMI' },
  pd: { dose: 'No label dose: information in peritoneal dialysis is inadequate.', src: 'L_IMI', warn: true },
  crrt: [
    { dose: '500 mg q6h', cond: 'Effluent 25 mL/kg/h (review recommendation)', src: 'JANG20' },
    { dose: '500 mg q6h (MIC up to 2); 1 g q6h (MIC 4-16)', cond: 'CVVH, CVVHD or CVVHDF at 20 or 37 mL/kg/h', src: 'LI20' }
  ],
  crrtSummary: '500 mg q6h; 1 g q6h for less susceptible organisms',
  notes: ['Seizures, confusion and myoclonus are reported, especially when doses exceed the recommendation (label).']
},
/* ---------------- Penicillins ---------------- */
{ id: 'piptazo', name: 'Piperacillin-tazobactam', cls: 'Penicillin + beta-lactamase inhibitor', src: 'L_TZP',
  usual: ['Most indications: 3.375 g q6h over 30 min', 'Nosocomial pneumonia: 4.5 g q6h (with an aminoglycoside)'],
  cols: ['3.375 g q6h regimen', 'Nosocomial pneumonia (4.5 g q6h)'],
  bands: [
    [41, null, ['3.375 g q6h', '4.5 g q6h']],
    [20, 40, ['2.25 g q6h', '3.375 g q6h']],
    [0, 19, ['2.25 g q8h', '2.25 g q6h']]
  ],
  ihd: { dose: '2.25 g q12h (nosocomial pneumonia: 2.25 g q8h), plus 0.75 g after each hemodialysis session on dialysis days.', src: 'L_TZP' },
  pd: { dose: 'CAPD: 2.25 g q12h (nosocomial pneumonia: 2.25 g q8h). No extra dose needed.', src: 'L_TZP' },
  crrt: [
    { dose: '4.5 g q8h', cond: 'Effluent 25 mL/kg/h (review recommendation)', src: 'JANG20' },
    { dose: '4.5 g q6h', cond: 'CVVH, ultrafiltration 1,000-2,150 mL/h', src: 'LI20' },
    { dose: '4.5 g loading dose, then 500 mg/h continuous infusion', cond: 'CVVH 30 mL/kg/h, or CVVHDF 15 + 15 mL/kg/h', src: 'LI20' }
  ],
  crrtWarn: 'Sources differ: 4.5 g q8h (Jang 2020) to 4.5 g q6h (Li 2020).',
  notes: ['Label: piperacillin-tazobactam was an independent risk factor for renal failure in critically ill patients; consider alternatives there.']
},
{ id: 'ampsul', name: 'Ampicillin-sulbactam', cls: 'Penicillin + beta-lactamase inhibitor', src: 'L_SAM',
  usual: ['1.5 g to 3 g IV q6h', 'Sulbactam maximum 4 g/day'],
  crclUnit: 'mL/min/1.73 m2 (label table)',
  bands: [
    [30, null, '1.5-3 g q6-8h'],
    [15, 29, '1.5-3 g q12h'],
    [5, 14, '1.5-3 g q24h'],
    [0, 4, 'No label row below CrCl 5', true]
  ],
  ihd: { dose: 'No label dose (the label says hemodialysis removes both parts). Pistolesi 2019: 1.5 g q12h, given after dialysis on dialysis days.', src: 'PIS19' },
  pd: { dose: 'Not found in the sources checked.', warn: true },
  crrt: [
    { dose: '1.5-3 g q6-8h', cond: 'CRRT, effluent not stated', src: 'PIS19' },
    { dose: '3 g loading dose, then 3 g q8h (dialysate 1-2 L/h) or 3 g q6h (3-4 L/h)', cond: 'CVVHD, systemic infection', src: 'UNMC23' }
  ],
  crrtSummary: '3 g q6-8h for systemic infection',
  notes: []
},
/* ---------------- Cephalosporins ---------------- */
{ id: 'cefepime', name: 'Cefepime', cls: 'Cephalosporin (4th gen)', src: 'L_FEP',
  usual: ['Moderate-severe pneumonia: 1-2 g q8-12h', 'Febrile neutropenia: 2 g q8h', 'cIAI (with metronidazole): 2 g q8-12h', 'Severe UTI or skin: 2 g q12h'],
  cols: ['500 mg q12h', '1 g q12h', '2 g q12h', '2 g q8h'],
  bands: [
    [61, null, ['500 mg q12h', '1 g q12h', '2 g q12h', '2 g q8h']],
    [30, 60, ['500 mg q24h', '1 g q24h', '2 g q24h', '2 g q12h']],
    [11, 29, ['500 mg q24h', '500 mg q24h', '1 g q24h', '2 g q24h']],
    [0, 10, ['250 mg q24h', '250 mg q24h', '500 mg q24h', '1 g q24h']]
  ],
  bandNote: 'First dose is the normal dose (as for CrCl over 60), except in hemodialysis.',
  ihd: { dose: '1 g on day 1, then 500 mg q24h; febrile neutropenia 1 g q24h. On dialysis days give after hemodialysis, at the same time each day.', src: 'L_FEP' },
  pd: { dose: 'CAPD: the usual dose every 48 h (500 mg, 1 g, 2 g or 2 g q48h by regimen).', src: 'L_FEP' },
  crrt: [
    { dose: '2 g loading dose, then 1 g q8-12h', cond: 'Effluent 25 mL/kg/h (review recommendation)', src: 'JANG20' },
    { dose: '1 g q8h', cond: 'CVVH or CVVHDF, effluent up to 1,000 mL/h', src: 'LI20' },
    { dose: '2 g q8h or 1 g q6h', cond: 'CVVH or CVVHDF, effluent 1,500 mL/h or more', src: 'LI20' },
    { dose: '2 g loading dose, then 1.5-1.75 g q8h', cond: 'CVVHD, dialysate 20-25 mL/kg/h', src: 'LI20' }
  ],
  crrtWarn: 'Sources differ (1 g q12h to 2 g q8h); the dose rises with effluent rate.',
  notes: ['Encephalopathy, myoclonus and seizures are reported, mostly with renal impairment and unadjusted doses; stop cefepime if neurotoxicity occurs (label).']
},
{ id: 'ceftazidime', name: 'Ceftazidime', cls: 'Cephalosporin (3rd gen)', src: 'L_CAZ',
  usual: ['Usual: 1 g IV q8-12h', 'Very severe infection, meningitis, immunocompromised: 2 g IV q8h'],
  bands: [
    [51, null, 'Usual dose'],
    [31, 50, '1 g q12h'],
    [16, 30, '1 g q24h'],
    [6, 15, '500 mg q24h'],
    [0, 5, '500 mg q48h (label row is "less than 5"; it has no row for 5-6)']
  ],
  bandNote: 'A 1 g loading dose may be given. In severe infection the label allows the table dose to be raised by 50% or given more often.',
  ihd: { dose: '1 g loading dose, then 1 g after each hemodialysis period.', src: 'L_CAZ' },
  pd: { dose: '1 g loading dose, then 500 mg q24h (or 250 mg in each 2 L of dialysis fluid).', src: 'L_CAZ' },
  crrt: [ { dose: '2 g loading dose, then 1-2 g q12h', cond: 'Effluent 25 mL/kg/h (review recommendation)', src: 'JANG20' } ],
  crrtSummary: '2 g loading dose, then 1-2 g q12h',
  notes: ['High levels in renal impairment can cause seizures (label).']
},
{ id: 'cza', name: 'Ceftazidime-avibactam', cls: 'Cephalosporin + beta-lactamase inhibitor', src: 'L_CZA',
  usual: ['2.5 g (2 g / 0.5 g) IV q8h over 2 h'],
  bands: [
    [51, null, '2.5 g q8h'],
    [31, 50, '1.25 g q8h'],
    [16, 30, '0.94 g q12h'],
    [6, 15, '0.94 g q24h'],
    [0, 5, '0.94 g q48h']
  ],
  bandNote: 'All doses over 2 hours. Check CrCl at least daily when renal function is changing.',
  ihd: { dose: 'Use the CrCl rows (6-15 or 5 and under). Give after hemodialysis on dialysis days; the label has no separate dose.', src: 'L_CZA' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [
    { dose: '1.25 g q8h (single patient)', cond: 'CVVH, effluent 2 L/h', src: 'WEN17' },
    { dose: '2.5 g q8h (case report)', cond: 'CVVHDF, ultrafiltration 0.25 L/h + dialysate 1.5 L/h', src: 'LI20' },
    { dose: '2.5 g q12h (single patient)', cond: 'CVVHD, dialysate 2 L/h', src: 'ZHA22' }
  ],
  crrtWarn: 'No established CRRT dose: only single-patient reports, and they differ.',
  notes: ['Lower cure rates were seen in patients with baseline CrCl 30-50 (label).']
},
{ id: 'ceftriaxone', name: 'Ceftriaxone', cls: 'Cephalosporin (3rd gen)', src: 'L_CRO',
  usual: ['1-2 g IV q24h (or divided q12h); maximum 4 g/day', 'Meningitis: 100 mg/kg/day (maximum 4 g/day), once daily or divided q12h'],
  bands: [ [0, null, 'No adjustment for renal impairment alone'] ],
  bandNote: 'With both hepatic dysfunction and significant renal disease, do not exceed 2 g/day and monitor closely.',
  ihd: { dose: 'No adjustment and no extra dose after dialysis (not removed by hemodialysis).', src: 'L_CRO' },
  pd: { dose: 'No adjustment (not removed by peritoneal dialysis).', src: 'L_CRO' },
  crrt: [ { dose: 'No adjustment', cond: 'CRRT', src: 'PIS19' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: []
},
/* ---------------- Fluoroquinolones ---------------- */
{ id: 'levofloxacin', name: 'Levofloxacin (IV)', cls: 'Fluoroquinolone', src: 'L_LEV',
  usual: ['Nosocomial pneumonia, cSSSI: 750 mg q24h', 'CAP: 750 mg q24h x 5 days, or 500 mg q24h x 7-14 days', 'cUTI / pyelonephritis: 750 mg q24h x 5 days or 250 mg q24h x 10 days'],
  cols: ['750 mg q24h regimen', '500 mg q24h regimen', '250 mg q24h regimen'],
  bands: [
    [50, null, ['750 mg q24h', '500 mg q24h', '250 mg q24h']],
    [20, 49, ['750 mg q48h', '500 mg once, then 250 mg q24h', 'No change']],
    [10, 19, ['750 mg once, then 500 mg q48h', '500 mg once, then 250 mg q48h', '250 mg q48h (uncomplicated UTI: no change)']],
    [0, 9, ['No label row (label covers only hemodialysis/CAPD below 10)', 'No label row', 'No label row'], true]
  ],
  ihd: { dose: '750 mg regimen: 750 mg once, then 500 mg q48h. 500 mg regimen: 500 mg once, then 250 mg q48h. No extra dose after dialysis.', src: 'L_LEV' },
  pd: { dose: 'CAPD: same as hemodialysis. No extra dose.', src: 'L_LEV' },
  crrt: [
    { dose: '250 mg q24h', cond: 'CVVH or CVVHDF at low intensity', src: 'LI20' },
    { dose: '250 mg q24h or 500 mg q48h', cond: 'CRRT, effluent not stated', src: 'PIS19' },
    { dose: '750 mg loading dose, then 500-750 mg q24h', cond: 'CVVHD 1-4 L/h, systemic infection', src: 'UNMC23' }
  ],
  crrtWarn: 'Sources differ a lot: 250 mg q24h (Li, Pistolesi) vs 500-750 mg q24h (UNMC). Li and UNMC advise against using it alone for Gram-negative infection on CRRT.',
  notes: []
},
{ id: 'ciprofloxacin', name: 'Ciprofloxacin (IV)', cls: 'Fluoroquinolone', src: 'L_CIP',
  usual: ['Nosocomial pneumonia: 400 mg q8h', 'Other infections: 400 mg q8-12h', 'cIAI (with metronidazole): 400 mg q12h'],
  bands: [
    [31, null, 'Usual dose'],
    [30, 30, 'No label row for exactly 30 (label: over 30 usual dose; 5-29 reduced)', true],
    [5, 29, '200-400 mg q18-24h (label dosing table)', true],
    [0, 4, 'No label row below CrCl 5', true]
  ],
  bandWarn: 'Label conflict: its highlights give 250-500 mg q18h for CrCl 5-29, its dosing table gives 200-400 mg q18-24h. A pharmacist should settle this.',
  ihd: { dose: 'No label dose (under 10% removed by dialysis). Pistolesi 2019: 400 mg q24h, given after dialysis on dialysis days.', src: 'PIS19' },
  pd: { dose: 'Not found (label: under 10% removed).', warn: true },
  crrt: [
    { dose: '200-400 mg q12h', cond: 'CRRT, effluent not stated', src: 'PIS19' },
    { dose: '400 mg q8h', cond: 'CVVH 30 mL/kg/h', src: 'LI20' },
    { dose: '200 mg q8h', cond: 'CVVHD, dialysate 3 L/h', src: 'LI20' },
    { dose: '400 mg q12h (MIC up to 0.5)', cond: 'CVVHDF, dialysate 2 L/h + ultrafiltration 2 L/h', src: 'LI20' }
  ],
  crrtWarn: 'Sources differ: 200-400 mg q12h to 400 mg q8h.',
  notes: []
},
/* ---------------- Others ---------------- */
{ id: 'metronidazole', name: 'Metronidazole (IV)', cls: 'Nitroimidazole', src: 'L_MTZ',
  usual: ['Anaerobic infection: 15 mg/kg loading dose, then 7.5 mg/kg q6h (first maintenance dose 6 h after the load); maximum 4 g/24 h'],
  bands: [ [0, null, 'Mild-moderate impairment: no adjustment. Severe impairment / ESRD: no specific dose; metabolites accumulate, so watch for toxicity.'] ],
  ihd: { dose: 'Label: a dose after hemodialysis may be needed (a session removes 40-65%); no amount given. Pistolesi 2019: 7.5 mg/kg q12h, after dialysis on dialysis days.', src: 'PIS19' },
  pd: { dose: 'CAPD: no adjustment; watch for toxicity.', src: 'L_MTZ' },
  crrt: [ { dose: 'No adjustment (7.5 mg/kg q6h)', cond: 'CRRT', src: 'PIS19' }, { dose: 'No adjustment', cond: 'CRRT/PIRRT', src: 'UNMC23' } ],
  crrtSummary: 'No adjustment',
  notes: ['Severe hepatic impairment (Child-Pugh C): reduce the dose by 50% (label).']
},
{ id: 'azithromycin', name: 'Azithromycin (IV)', cls: 'Macrolide', src: 'L_AZM',
  usual: ['CAP: 500 mg IV daily for at least 2 days, then oral 500 mg daily to complete 7-10 days', 'Infuse 1 mg/mL over 3 h or 2 mg/mL over 1 h; never bolus'],
  bands: [ [0, null, 'The label gives no renal dose change (exposure rises about 35% when GFR is under 10).'] ],
  ihd: { dose: 'Not in the label. Pistolesi 2019: no adjustment.', src: 'PIS19' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No adjustment', cond: 'CRRT', src: 'PIS19' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: []
},
{ id: 'linezolid', name: 'Linezolid', cls: 'Oxazolidinone', src: 'L_LZD',
  usual: ['600 mg IV or oral q12h'],
  bands: [ [0, null, 'No adjustment'] ],
  bandNote: 'Its two main metabolites accumulate in renal impairment; the label says to weigh this risk.',
  ihd: { dose: 'No adjustment; give the dose after hemodialysis (a 3-hour session removes about 30%).', src: 'L_LZD' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No adjustment', cond: 'CRRT', src: 'PIS19' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: []
},
{ id: 'tigecycline', name: 'Tigecycline', cls: 'Glycylcycline', src: 'L_TGC',
  usual: ['100 mg IV once, then 50 mg q12h over 30-60 min'],
  bands: [ [0, null, 'No adjustment'] ],
  ihd: { dose: 'No adjustment (not removed by hemodialysis).', src: 'L_TGC' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No adjustment', cond: 'CRRT', src: 'PIS19' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: ['Severe hepatic impairment (Child-Pugh C): 100 mg once, then 25 mg q12h (label).', 'Boxed warning: higher all-cause mortality in trials (label).']
},
/* ---------------- Glycopeptide ---------------- */
{ id: 'vancomycin', name: 'Vancomycin (IV)', cls: 'Glycopeptide', src: 'RYB20',
  usual: ['Loading dose (critically ill): 20-35 mg/kg actual body weight, maximum 3,000 mg', 'Maintenance with normal renal function: 15-20 mg/kg actual body weight q8-12h', 'Target AUC 400-600 mg.h/L (MIC 1); trough-only monitoring (15-20) is no longer recommended'],
  bands: [ [0, null, 'Give the full loading dose, then set maintenance by AUC or levels. Label rule of thumb: daily dose in mg is about 15 x CrCl (mL/min).'] ],
  calc: 'vanco',
  bandNote: 'Label: the first dose should be at least 15 mg/kg in any degree of renal impairment; measure levels to guide therapy.',
  ihd: { dose: 'Rybak 2020 (mg/kg, each session). Given after dialysis: loading 25; maintenance 7.5 (low-flux) or 10 (high-flux). Given during dialysis: loading 30 (low-flux) or 35 (high-flux); maintenance 7.5-10 or 10-15. Keep pre-dialysis levels 15-20 mg/L, checked at least weekly. No sampling during dialysis or within 2 h after.', src: 'RYB20' },
  pd: { dose: 'No systemic dose found. Intraperitoneal dosing for PD peritonitis is not in this table.', warn: true },
  crrt: [ { dose: 'Loading 20-25 mg/kg actual body weight, then 7.5-10 mg/kg q12h; check a level within the first 24 h', cond: 'CRRT, effluent 20-25 mL/kg/h', src: 'RYB20' } ],
  crrtSummary: 'Loading 20-25 mg/kg, then 7.5-10 mg/kg q12h (effluent 20-25 mL/kg/h); levels',
  notes: ['Obese patients: loading 20-25 mg/kg actual body weight (maximum 3,000 mg); maintenance usually not above 4,500 mg/day (Rybak 2020).', 'SLED/PIRRT: loading 20-25 mg/kg, then 15 mg/kg after the session or in its last 60-90 min (Rybak 2020).']
},
/* ---------------- Aminoglycosides ---------------- */
{ id: 'amikacin', name: 'Amikacin', cls: 'Aminoglycoside', src: 'L_AMK',
  usual: ['Label: 15 mg/kg/day as 7.5 mg/kg q12h or 5 mg/kg q8h; maximum 1.5 g/day', 'Extended interval: 15 mg/kg per dose (review table)'],
  bands: [
    [60, null, '15 mg/kg q24h (extended interval)'],
    [40, 59, '15 mg/kg q36h (extended interval)'],
    [20, 39, '15 mg/kg q48h (extended interval)'],
    [0, 19, '7.5 mg/kg loading, then 7.5 mg/kg q48h (conventional dosing)']
  ],
  bandSrc: 'NAY10',
  bandNote: 'Label method: 7.5 mg/kg every (serum creatinine in mg/dL x 9) hours. Always dose by levels: avoid peaks above 35 and troughs above 10 mcg/mL (label).',
  ihd: { dose: 'No amikacin hemodialysis dose found in the open sources checked; dose by levels and ask the pharmacist. The label methods are not for patients on dialysis.', warn: true },
  pd: { dose: 'No systemic dose found.', warn: true },
  crrt: [ { dose: '25 mg/kg q48h, then by levels', cond: 'CVVH or CVVHDF at 30 mL/kg/h; no dose could be predicted for CVVHD', src: 'LI20' } ],
  crrtSummary: '25 mg/kg q48h (CVVH/CVVHDF 30 mL/kg/h), then by levels',
  crrtWarn: 'Single study basis. Dose by levels.',
  notes: []
},
{ id: 'gentamicin', name: 'Gentamicin', cls: 'Aminoglycoside', src: 'L_GEN',
  usual: ['Label: 3 mg/kg/day in 3 doses q8h (up to 5 mg/kg/day if life-threatening)', 'Extended interval (Hartford): 7 mg/kg per dose'],
  bands: [
    [60, null, '7 mg/kg q24h (extended interval)'],
    [40, 59, '7 mg/kg q36h (extended interval)'],
    [20, 39, '7 mg/kg q48h (extended interval)'],
    [0, 19, 'Extended interval not used. Conventional: 2-3 mg/kg loading, then 1.7 mg/kg q48h (Nayak-Rao 2010)']
  ],
  bandSrc: 'NIC95',
  bandNote: 'Label method: 1 mg/kg every (serum creatinine x 8) hours. Dose by levels: avoid prolonged peaks above 12 and troughs above 2 mcg/mL (label, conventional dosing).',
  ihd: { dose: '1-1.7 mg/kg at the end of each dialysis, by severity.', src: 'L_GEN' },
  pd: { dose: 'No systemic dose found.', warn: true },
  crrt: [
    { dose: '7 mg/kg q24h as a starting option', cond: 'CRRT 40 mL/kg/h (simulation study; no regimen met the trough safety target)', src: 'HE22' },
    { dose: 'Full (unreduced) loading dose, then by levels', cond: 'CVVH 45 mL/kg/h', src: 'PET13' }
  ],
  crrtWarn: 'Weak evidence. Give a full loading dose and dose by levels.',
  notes: []
},
/* ---------------- Polymyxins ---------------- */
{ id: 'colistin', name: 'Colistimethate (CMS, colistin)', cls: 'Polymyxin', src: 'TSU19',
  usual: ['Loading dose: 300 mg colistin base activity (CBA), about 9 million IU, over 0.5-1 h, whatever the renal function; first maintenance dose 12-24 h later', 'Normal renal function: 300-360 mg CBA/day (9-10.9 million IU) in 2 doses q12h', 'Units: 1 million IU = about 33 mg CBA = about 80 mg CMS. Never prescribe in mg of CMS.'],
  bands: [
    [90, null, '360 mg CBA/day (10.9 MIU), as 2 doses q12h'],
    [80, 89, '340 mg CBA/day (10.3 MIU), as 2 doses q12h'],
    [70, 79, '300 mg CBA/day (9.0 MIU), as 2 doses q12h'],
    [60, 69, '275 mg CBA/day (8.35 MIU), as 2 doses q12h'],
    [50, 59, '245 mg CBA/day (7.4 MIU), as 2 doses q12h'],
    [40, 49, '220 mg CBA/day (6.65 MIU), as 2 doses q12h'],
    [30, 39, '195 mg CBA/day (5.9 MIU), as 2 doses q12h'],
    [20, 29, '175 mg CBA/day (5.3 MIU), as 2 doses q12h'],
    [10, 19, '160 mg CBA/day (4.85 MIU), as 2 doses q12h'],
    [5, 9, '145 mg CBA/day (4.4 MIU), as 2 doses q12h'],
    [0, 4, '130 mg CBA/day (3.95 MIU), as 2 doses q12h (row for CrCl 0)']
  ],
  bandNote: 'Consensus 2019 table (target average colistin level 2 mg/L). Use adjusted body weight to estimate CrCl. Do not mix with the label table (mg/kg CBA), which is a different system.',
  ihd: { dose: 'Non-dialysis day: 130 mg CBA/day (3.95 MIU). Dialysis day: add 40 mg CBA (1.2 MIU) for a 3-h session or 50 mg CBA (1.6 MIU) for a 4-h session, given with the next regular dose after dialysis.', src: 'TSU19' },
  pd: { dose: 'Not found in the label or the consensus.', warn: true },
  crrt: [ { dose: '440 mg CBA/day (13.3 MIU) = 220 mg CBA q12h (6.65 MIU q12h)', cond: 'CRRT; the consensus does not state the effluent rate', src: 'TSU19' } ],
  crrtSummary: '220 mg CBA (6.65 MIU) q12h after the 300 mg CBA loading dose',
  notes: ['Label (Xellia 2026) table, mg/kg CBA per day: CrCl 80 and over 2.5-5 in 2-4 doses; 50-79 2.5-3.8 in 2 doses; 30-49 2.5 once daily or in 2 doses; 10-29 1.5 q36h. It has no loading dose and no dialysis dose.', 'Use therapeutic drug monitoring where available (consensus).']
},
{ id: 'polymyxinb', name: 'Polymyxin B (IV)', cls: 'Polymyxin', src: 'TSU19',
  usual: ['Loading dose: 2-2.5 mg/kg total body weight (20,000-25,000 IU/kg) over 1 h', 'Maintenance: 1.25-1.5 mg/kg total body weight (12,500-15,000 IU/kg) q12h over 1 h', '1 mg polymyxin B base = 10,000 units'],
  bands: [ [0, null, 'No adjustment (consensus 2019)'] ],
  bandWarn: 'Label vs consensus: the label says to reduce below 15,000 units/kg/day in renal impairment; the 2019 consensus says not to adjust. A pharmacist should decide which to follow.',
  ihd: { dose: 'No adjustment of loading or maintenance dose in any renal replacement therapy (consensus).', src: 'TSU19' },
  pd: { dose: 'No adjustment in renal replacement therapy (consensus); PD not addressed separately.', src: 'TSU19' },
  crrt: [ { dose: 'No adjustment', cond: 'Any renal replacement therapy', src: 'TSU19' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: ['Label boxed warning: falling urine output and rising BUN are reasons to stop the drug.']
},
/* ---------------- Sulfonamide ---------------- */
{ id: 'tmpsmx', name: 'Trimethoprim-sulfamethoxazole (IV)', cls: 'Sulfonamide', src: 'L_SXT',
  usual: ['Doses are of the trimethoprim (TMP) part', 'PJP pneumonia: 15-20 mg/kg/day in 3-4 doses q6-8h x 14 days', 'Severe UTI: 8-10 mg/kg/day in 2-4 doses q6-12h'],
  bands: [ [31, null, 'Usual dose'], [15, 30, 'Half the usual dose'], [0, 14, 'Not recommended'] ],
  bandWarn: 'The label also states a maximum of 960 mg TMP per day, which is below the PJP mg/kg dose for most adults. A pharmacist should settle this.',
  ihd: { dose: 'No dose found (hemodialysis is only moderately effective at removal).', warn: true },
  pd: { dose: 'No dose found (peritoneal dialysis does not remove it).', warn: true },
  crrt: [ { dose: 'TMP 10 mg/kg/day divided q12h as a starting dose', cond: 'CVVH or CVVHD, 1-6 L/h', src: 'LI20' } ],
  crrtSummary: 'TMP 10 mg/kg/day divided q12h (starting dose)',
  notes: []
},
/* ---------------- Antifungals ---------------- */
{ id: 'fluconazole', name: 'Fluconazole (IV)', cls: 'Azole antifungal', src: 'L_FLU',
  usual: ['Candidemia (IDSA 2016): 800 mg (12 mg/kg) loading, then 400 mg (6 mg/kg) daily', 'Label: loading dose of twice the daily dose on day 1'],
  bands: [ [51, null, '100% of the usual dose'], [0, 50, '50% of the usual dose (not on dialysis)'] ],
  bandNote: 'Give the full loading dose first; reduce only the maintenance doses (label: loading 50-400 mg in renal impairment, then adjust).',
  ihd: { dose: '100% of the usual dose after each hemodialysis; on non-dialysis days a reduced dose by CrCl.', src: 'L_FLU' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [
    { dose: '400 mg q12h', cond: 'CVVHDF, effluent 3 L/h', src: 'PAT11' },
    { dose: '500-600 mg q12h', cond: 'Critically ill on CRRT, effluent not stated', src: 'SOR23' },
    { dose: '400-800 mg q24h', cond: 'Effluent about 1 L/h', src: 'LI20' },
    { dose: '900 mg loading, then 600 mg q12h', cond: 'CVVHD, dialysate 4 L/h', src: 'LI20' }
  ],
  crrtWarn: 'Sources differ widely; CRRT removes fluconazole well, so do not halve the dose. Usual ICU effluent rates point to 400-600 mg q12h.',
  notes: []
},
{ id: 'voriconazole', name: 'Voriconazole (IV)', cls: 'Azole antifungal', src: 'L_VOR',
  usual: ['Loading: 6 mg/kg q12h for the first 24 h', 'Maintenance: 4 mg/kg q12h (aspergillosis); 3-4 mg/kg q12h (candidemia)'],
  bands: [ [50, null, 'No adjustment'], [0, 49, 'IV dose unchanged, but the IV vehicle (SBECD) accumulates: use oral voriconazole unless the benefit justifies IV, and watch serum creatinine.', true] ],
  bandWarn: 'IDSA 2016 does not recommend IV voriconazole at CrCl under 50 (cyclodextrin); the label allows it when benefit justifies.',
  ihd: { dose: 'No adjustment (a 4-hour session does not remove enough to matter).', src: 'L_VOR' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No adjustment; IV can be used without significant SBECD build-up', cond: 'CVVH, median ultrafiltration 38 mL/kg/h', src: 'KIS15' }, { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: ['Mild-moderate hepatic impairment (Child-Pugh A/B): half the maintenance dose (label).']
},
{ id: 'caspofungin', name: 'Caspofungin', cls: 'Echinocandin', src: 'L_CAS',
  usual: ['70 mg loading dose on day 1, then 50 mg daily'],
  bands: [ [0, null, 'No adjustment'] ],
  ihd: { dose: 'No extra dose (not dialyzable).', src: 'L_CAS' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' }, { dose: '70 mg loading, then 50 mg daily (70 mg daily if over 80 kg)', cond: 'CRRT', src: 'SOR23' } ],
  crrtSummary: 'No adjustment',
  notes: ['Moderate hepatic impairment (Child-Pugh 7-9): 35 mg daily (label).']
},
{ id: 'micafungin', name: 'Micafungin', cls: 'Echinocandin', src: 'L_MCF',
  usual: ['Candidemia: 100 mg daily', 'Esophageal candidiasis: 150 mg daily'],
  bands: [ [0, null, 'No adjustment'] ],
  ihd: { dose: 'No extra dose (highly protein bound, not dialyzable).', src: 'L_MCF' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [ { dose: 'No change', cond: 'CVVH, CVVHD, CVVHDF', src: 'LI20' } ],
  crrtSummary: 'No adjustment',
  notes: []
},
{ id: 'lamb', name: 'Liposomal amphotericin B (AmBisome)', cls: 'Polyene', src: 'L_LAMB',
  usual: ['Systemic Aspergillus, Candida, Cryptococcus: 3-5 mg/kg/day', 'Empirical (febrile neutropenia): 3 mg/kg/day'],
  bands: [ [0, null, 'No renal dose change in the label (renal impairment not studied)'] ],
  ihd: { dose: 'Hemodialysis does not appear to change elimination significantly.', src: 'L_LAMB' },
  pd: { dose: 'Peritoneal dialysis does not appear to change elimination significantly.', src: 'L_LAMB' },
  crrt: [ { dose: '5 mg/kg/day, not affected by CRRT', cond: 'CRRT ("lipid formulation")', src: 'SOR23' } ],
  crrtSummary: 'No adjustment',
  notes: ['Monitor renal function closely, especially with other nephrotoxic drugs (label).']
},
/* ---------------- Antivirals ---------------- */
{ id: 'acyclovir', name: 'Acyclovir (IV)', cls: 'Antiviral', src: 'L_ACV',
  usual: ['HSV encephalitis, VZV in immunocompromised: 10 mg/kg q8h', 'Mucocutaneous HSV in immunocompromised: 5 mg/kg q8h', 'Obese: dose on ideal body weight; infuse over at least 1 h'],
  crclUnit: 'mL/min/1.73 m2 (label table)',
  bands: [ [51, null, '100% of the dose q8h'], [26, 50, '100% of the dose q12h'], [11, 25, '100% of the dose q24h'], [0, 10, '50% of the dose q24h'] ],
  ihd: { dose: 'Use the CrCl 10-and-under schedule, plus an extra dose after each dialysis.', src: 'L_ACV' },
  pd: { dose: 'No extra dose after the interval is adjusted.', src: 'L_ACV' },
  crrt: [
    { dose: '5-7.5 mg/kg q24h', cond: 'CVVH, CVVHD or CVVHDF at about 1 L/h', src: 'LI20' },
    { dose: 'Encephalitis/VZV: 7.5 mg/kg q24h (1 L/h), 10 mg/kg q24h (2 L/h), 10 mg/kg q12h (3-4 L/h)', cond: 'CVVHD by dialysate flow', src: 'UNMC23' }
  ],
  crrtWarn: 'Dose depends on effluent rate; evidence is limited above 2 L/h.',
  notes: []
},
{ id: 'ganciclovir', name: 'Ganciclovir (IV)', cls: 'Antiviral', src: 'L_GCV',
  usual: ['Induction: 5 mg/kg q12h', 'Maintenance: 5 mg/kg daily'],
  cols: ['Induction', 'Maintenance'],
  bands: [
    [70, null, ['5 mg/kg q12h', '5 mg/kg q24h']],
    [50, 69, ['2.5 mg/kg q12h', '2.5 mg/kg q24h']],
    [25, 49, ['2.5 mg/kg q24h', '1.25 mg/kg q24h']],
    [10, 24, ['1.25 mg/kg q24h', '0.625 mg/kg q24h']],
    [0, 9, ['1.25 mg/kg 3 times a week after hemodialysis', '0.625 mg/kg 3 times a week after hemodialysis']]
  ],
  ihd: { dose: 'Induction no more than 1.25 mg/kg 3 times a week; maintenance no more than 0.625 mg/kg 3 times a week; give shortly after dialysis.', src: 'L_GCV' },
  pd: { dose: 'Not found in the label.', warn: true },
  crrt: [
    { dose: '5 mg/kg q48h', cond: 'CVVHD, dialysate 1 L/h', src: 'LI20' },
    { dose: '2.5 mg/kg q24h', cond: 'CVVHDF, 1 L/h + 1 L/h', src: 'LI20' },
    { dose: 'Induction 2.5 mg/kg q24h (1 L/h) or q12h (2 L/h or more); maintenance 1.25 mg/kg q24h or q12h', cond: 'CVVHD by dialysate flow', src: 'UNMC23' }
  ],
  crrtWarn: 'Sources differ and evidence is limited at higher effluent rates.',
  notes: []
}
];
