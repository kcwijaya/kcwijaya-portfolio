'use client';

const RootsCard = ({
  icon,
  org,
  date,
  role,
  description,
}: {
  icon: string;
  org: string;
  date: string;
  role: string;
  description: string;
}) => (
  <div className="flex flex-col gap-3 p-5 rounded-xl border border-gray-100 bg-white">
    <div className="flex flex-row gap-3 items-center">
      <div className="w-8 h-8 rounded-lg bg-[#EEEDFE] flex items-center justify-center shrink-0 text-primary text-sm">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold text-gray-900">{org}</p>
        <p className="text-xs text-primary font-medium">{role}</p>
        <p className="text-xs text-gray-400">{date}</p>
      </div>
    </div>
    <div className="h-px bg-gray-100" />
    <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
  </div>
);

const TimelineBullets = ({ bullets }: { bullets: string[] }) => (
  <ul className="flex flex-col gap-2">
    {bullets.map((bullet, i) => (
      <li key={i} className="flex gap-3 text-sm text-gray-600">
        <span className="text-primary shrink-0 mt-0.5">—</span>
        <span>{bullet}</span>
      </li>
    ))}
  </ul>
);

const TimelineItem = ({
  company,
  role,
  dates,
  location,
  bullets,
  subsections,
  isLast = false,
}: {
  company: string;
  role?: string;
  dates: string;
  location: string;
  bullets?: string[];
  subsections?: {
    label: string;
    role: string;
    dates: string;
    bullets: string[];
  }[];
  isLast?: boolean;
}) => (
  <div className="flex gap-4 md:gap-5">
    <div className="flex flex-col items-center">
      <div className="w-3 h-3 rounded-full bg-primary shrink-0 mt-1" />
      {!isLast && <div className="w-px bg-gray-200 flex-1 mt-1" />}
    </div>
    <div
      className={`flex flex-col gap-4 ${isLast ? 'pb-0' : 'pb-10'} flex-1 min-w-0`}
    >
      <div>
        <p className="text-base font-semibold text-gray-900">{company}</p>
        {role && <p className="text-sm text-primary font-medium">{role}</p>}
        <p className="text-xs text-gray-400 mt-0.5">
          {dates} · {location}
        </p>
      </div>
      {bullets && <TimelineBullets bullets={bullets} />}
      {subsections && (
        <div className="flex flex-col gap-6">
          {subsections.map((sub, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="flex flex-row items-center gap-3">
                <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                  {sub.label}
                </span>
                <div className="h-px bg-gray-100 flex-1" />
              </div>
              <div>
                <p className="text-sm text-primary font-medium">{sub.role}</p>
                <p className="text-xs text-gray-400">{sub.dates}</p>
              </div>
              <TimelineBullets bullets={sub.bullets} />
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

export const ExperienceSection = () => {
  return (
    <section
      className="w-full py-16 md:py-24 px-6 md:px-16 bg-[#F7F5F2]"
      id="experience"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Experience
        </p>

        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            Where it started
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            <RootsCard
              icon="♥"
              org="Miles for Smiles"
              date="High school · Surabaya"
              role="Organizer"
              description="Organized walkathons and fundraisers that paid for cleft-lip surgeries for ostracized, underprivileged children in Indonesia."
            />
            <RootsCard
              icon="💻"
              org="World Vision"
              date="High school · Surabaya"
              role="Founder"
              description="Founded the local chapter, teaching typing, word processing, and internet usage to kids in underserved areas."
            />
            <RootsCard
              icon="🧪"
              org="Sahabat Lingkungan Labs"
              date="2012 · Surabaya"
              role="Laboratory Intern"
              description="Assisted in research and quality validation of mushroom- and shark cartilage–derived compounds for cardiovascular and cancer therapies, supporting efforts to develop affordable treatments for patients in Indonesia."
            />
            <RootsCard
              icon="🏥"
              org="Stanford School of Medicine"
              date="2016 · Stanford, CA"
              role="Software Engineering Intern"
              description="Built web tools that gave clinicians instant access to patient symptom scores — information that previously took weeks to surface."
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            Work experience
          </p>
          <div className="flex flex-col">
            <TimelineItem
              company="Sirona Medical"
              role="Staff Software Engineer, Technical Lead"
              dates="2022 – Present"
              location="San Francisco, CA"
              bullets={[
                'Technical lead across the Workflow and Growth teams — owning technical direction, sprint execution, and 0→1 delivery on initiatives that directly unblocked sales cycles.',
                'Core contributor to the industry-first cloud-native radiology platform running entirely in a browser. No hardware. No setup. Any clinic, anywhere in the world.',
                "Designed and built UX and application-layer integrations for AI-assisted radiology workflows, embedding model outputs seamlessly into the clinician's existing experience.",
                'Built a custom rich-text editor for radiology reporting with real-time voice dictation, structured templates, and an extensible plugin architecture.',
                'Eliminated a polling pattern responsible for ~86M monthly requests, reducing network traffic by over 98%.',
                'Mentored engineers through promotion cycles from junior to senior to staff, and stepped into cross-functional coordination during a management gap.',
              ]}
            />
            <TimelineItem
              company="Meta, Inc"
              dates="2017 – 2022"
              location="Menlo Park, CA"
              subsections={[
                {
                  label: 'Full-time',
                  role: 'Senior Software Engineer',
                  dates: '2018 – 2022',
                  bullets: [
                    'Foundational engineer on Branded Content, growing it from public beta to a large-scale ecosystem generating $14M+ in weekly revenue for creators, brands, and Meta.',
                    'Owned the creator-to-advertiser monetization funnel end-to-end — creator discovery, campaign execution, and performance reporting.',
                    'Built creator monetization capabilities in response to the pandemic: paid online events, fan subscriptions, and expanded pathways across Pages and Groups — driving 159% growth in key metrics.',
                    'Led privacy-first engineering overhauls including data anonymization in messaging that achieved GDPR compliance and averted significant regulatory risk.',
                    'Contributed to Fix Corps, a company-wide engineering initiative — resulting in 100K+ bugs fixed, $200M+ in infrastructure savings, 8.6MW of power saved, and 12PB+ of storage reclaimed.',
                    "Received two consecutive 'Redefines Expectations' ratings — top ~3% of the company, noted as unprecedented by management.",
                  ],
                },
                {
                  label: 'Intern',
                  role: 'Software Engineer Intern',
                  dates: 'Summer 2017',
                  bullets: [
                    'Built large-scale evaluation tooling for Facebook Search, combining automated screenshot generation and human-rating workflows to improve search relevance and ranking quality.',
                  ],
                },
              ]}
            />
            <TimelineItem
              company="Microsoft"
              role="Software Engineer Intern"
              dates="Summers 2015 & 2016"
              location="Redmond, WA"
              isLast
              bullets={[
                'Built localization infrastructure across two internships, including a unified UI localization service and a cloud-based translation memory platform that helped make Microsoft products more accessible to non-English speakers worldwide.',
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
