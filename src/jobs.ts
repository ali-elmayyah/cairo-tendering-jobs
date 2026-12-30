export type Group = 'first' | 'next' | 'remote'

export type Job = {
  id: string
  group: Group
  title: string
  employer: string
  place: string
  /** ISO dates. Leave out what the posting does not state. */
  posted?: string
  closes?: string
  fit: string
  gap: string
  url: string
}

export const checkedOn = '2026-12-30'

export const groups: { id: Group; name: string; note: string }[] = [
  { id: 'first', name: 'Apply first', note: 'Closest match to your background.' },
  { id: 'next', name: 'Apply next', note: 'Good roles that ask for a bit more, or something slightly different.' },
  { id: 'remote', name: 'Remote', note: 'Open to people living in Egypt.' },
]

export const jobs: Job[] = [
  {
    id: 'eaton-79771',
    group: 'first',
    title: 'UPS Services Tendering Engineer',
    employer: 'Eaton',
    place: 'New Cairo',
    posted: '2026-12-17',
    fit: 'Proposals, pricing and BOQs. No minimum years, and data center experience is a plus.',
    gap: 'UPS systems and batteries.',
    url: 'https://eaton.eightfold.ai/careers/job/687240832406',
  },
  {
    id: 'hitachi-r0148502',
    group: 'first',
    title: 'Tender/Quotation Specialist',
    employer: 'Hitachi Energy',
    place: 'Cairo',
    posted: '2026-12-20',
    fit: 'RFPs, technical and commercial offers, contract terms.',
    gap: 'Asks for 2+ years in tendering and an electrical engineering degree.',
    url: 'https://www.hitachienergy.com/careers/open-jobs/details/JID3-233135',
  },
  {
    id: 'irsc-gfwzbmbgh6dt',
    group: 'first',
    title: 'Project Engineer',
    employer: 'IRSC',
    place: 'Mokattam, Cairo',
    posted: '2026-12-10',
    closes: '2027-02-08',
    fit: 'Names a renewable energy degree. Schedules, reports and bid packages.',
    gap: 'Asks for a year on solar EPC projects, plus MS Project and Primavera.',
    url: 'https://wuzzuf.net/jobs/p/gfwzbmbgh6dt-project-engineer-irsc-cairo-egypt',
  },
  {
    id: 'jll-req522706',
    group: 'next',
    title: 'MEP Executive, Malls',
    employer: 'JLL',
    place: 'Cairo',
    posted: '2026-11-30',
    closes: '2026-12-31',
    fit: 'Asks for 1 to 3 years. Reviewing drawings and submittals, following up contractors, keeping project records.',
    gap: 'Shopping mall fit-out, HVAC and plumbing. Asks for an electrical or mechanical degree.',
    url: 'https://jll.wd1.myworkdayjobs.com/jllcareers/job/Cairo-EGY/Junior-Fit-Out-Coordinator--MEP----Shopping-Malls_REQ522706',
  },
  {
    id: 'ugi-powzhmmtor1y',
    group: 'next',
    title: 'Electrical & Tender Engineer',
    employer: 'United Group Integrated',
    place: 'Smart Village, Giza',
    posted: '2026-11-23',
    closes: '2027-01-22',
    fit: 'Mostly tendering: power, lighting, panels and BOQ pricing.',
    gap: 'Asks for 2 to 5 years with an MEP contractor.',
    url: 'https://wuzzuf.net/jobs/p/powzhmmtor1y-electrical-tender-engineer-united-group-integrated-giza-egypt',
  },
  {
    id: 'propanel-en2k7btuvjk4',
    group: 'next',
    title: 'Tender Engineer',
    employer: 'Pro Panel',
    place: 'Nasr City, Cairo',
    posted: '2026-11-18',
    closes: '2027-01-17',
    fit: 'Three openings. Costing for electrical panels, with AutoCAD and Excel.',
    gap: 'Asks for 2 to 5 years and leans towards mechanical.',
    url: 'https://wuzzuf.net/jobs/p/en2k7btuvjk4-tender-engineer-pro-panel-cairo-egypt',
  },
  {
    id: 'contracts-wcx8l0tnwkcf',
    group: 'next',
    title: 'Contracts & Commercial Engineer',
    employer: 'Employer not named',
    place: 'Cairo',
    posted: '2026-12-27',
    fit: 'Contract terms, payment applications and variation orders.',
    gap: 'Asks for 2 to 3 years and prefers a mechanical or civil degree.',
    url: 'https://wuzzuf.net/jobs/p/wcx8l0tnwkcf-contracts-commercial-engineer-cairo-egypt',
  },
  {
    id: 'pillars-qxx53r7y',
    group: 'next',
    title: 'Solar Energy Presales Engineer',
    employer: 'Pillars',
    place: 'Cairo',
    fit: 'Runs tenders for solar projects and accepts a renewable energy degree.',
    gap: 'PVsyst and solar design. The posting has no date, so it may be old.',
    url: 'https://careers-page.com/pillars/job/QXX53R7Y',
  },
  {
    id: 'pavago-3d57c7239c',
    group: 'remote',
    title: 'Project Coordinator',
    employer: 'Pavago, for a client it does not name',
    place: 'Remote from Egypt',
    posted: '2026-12-28',
    fit: 'Schedules, trackers and status reports. PMP in progress counts as a plus.',
    gap: 'US business hours, so evenings and nights in Cairo. Asks for 2+ years and Asana or Trello.',
    url: 'https://apply.workable.com/pavago/jobs/view/3D57C7239C.md',
  },
]
