'use client';

const getTagStyle = (tag: string) => {
  const companyTags = ['Sirona', 'Meta', 'Stanford'];
  return companyTags.includes(tag)
    ? 'bg-primary/10 text-primary'
    : 'bg-gray-100 text-gray-600';
};

const workProjects = [
  {
    name: 'This Portfolio',
    description:
      "The site you're looking at. Designed and built from scratch with a focus on storytelling, typography, and making a resume feel human.",
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    thumb: '/portfolio.png',
    thumbColor: 'bg-[#EEEDFE]',
    thumbIcon: '✦',
    anchorTop: true,
  },
  {
    name: 'AI-Integrated Report Editor',
    description:
      'Rich-text editor with real-time voice dictation, AI-powered auto impressions, AI-facilitated focus mode, and an extensible plugin system for structured radiology reporting.',
    tags: [
      'Sirona',
      'React',
      'TypeScript',
      'Slate.js',
      'GraphQL',
      'AI',
      'Recoil',
    ],
    thumb: '/reporter.png',
    thumbColor: 'bg-[#EEEDFE]',
    thumbIcon: '📝',
    anchorTop: true,
  },
  {
    name: 'Smart Worklist',
    description:
      'Configurable radiology worklist with clinic and user-level permissions, workflow automation by status and criticality, and dynamic filtering.',
    tags: ['Sirona', 'React', 'TypeScript', 'TanStack', 'GraphQL', 'Python'],
    thumb: '/worklist.png',
    thumbColor: 'bg-[#E1F5EE]',
    thumbIcon: '📋',
    anchorTop: true,
  },
  {
    name: 'Admin Portal',
    description:
      'Permissioned admin portal for managing users, clinics, and generating reports for clinical productivity.',
    tags: ['Sirona', 'React', 'TypeScript', 'Tailwind', 'react-router'],
    thumb: '/admin.png',
    thumbColor: 'bg-[#E1F5EE]',
    thumbIcon: '📋',
  },
  {
    name: 'Patient Jacket',
    description:
      'Unified patient view with cross-window sync and an integrated AI layer that summarizes relevant priors — giving radiologists everything in one place.',
    tags: ['Sirona', 'React', 'TypeScript', 'TanStack', 'AI'],
    thumb: '/pj.png',
    thumbColor: 'bg-[#FAECE7]',
    thumbIcon: '🧑‍⚕️',
    anchorTop: true,
  },
  {
    name: 'Brand Collabs Manager',
    description:
      'Marketplace connecting creators and brands — with creator portfolios, engagement insights, and tools for brands to launch campaigns and RFPs.',
    tags: ['Meta', 'React', 'Hack', 'GraphQL', 'Flow'],
    thumb: '/bcm.jpeg',
    thumbColor: 'bg-[#E6F1FB]',
    thumbIcon: '🤝',
    anchorTop: true,
  },
  {
    name: 'Paid Online Events',
    description:
      'First paywalled content experience on Facebook — built during the pandemic to let creators and businesses host ticketed live events across all video surfaces.',
    tags: ['Meta', 'React', 'Hack', 'Android', 'iOS'],
    thumb: '/poe.jpg',
    thumbColor: 'bg-[#FBEAF0]',
    thumbIcon: '🎟️',
  },
  {
    name: 'Fan Subscriptions',
    description:
      "Facebook's answer to Patreon — a recurring subscription platform letting fans directly support the creators they love.",
    tags: ['Meta', 'React', 'Hack', 'Android', 'iOS'],
    thumb: '/subs.jpg',
    thumbColor: 'bg-[#FAEEDA]',
    thumbIcon: '❤️',
  },
  {
    name: 'Creator Incentives Platform',
    description:
      "Managed and built Facebook's creator bonus platform — distributing millions in incentives to drive content creation and engagement across the ecosystem.",
    tags: ['Meta', 'React', 'Hack', 'GraphQL', 'Flow'],
    thumb: '/subs_bonus.png',
    thumbColor: 'bg-[#E1F5EE]',
    thumbIcon: '💰',
  },
];

const stanfordProjects = [
  {
    name: 'Conquering the Cold',
    description:
      'ARIMAX time series model combining CDC, NCDC, Google Trends, and Twitter data to predict flu outbreaks before they happen.',
    tags: ['Python', 'TensorFlow', 'ML'],
    thumb: 'cold.png',
    thumbColor: 'bg-[#E1F5EE]',
    thumbIcon: '🦠',
    anchorTop: true,
  },
  {
    name: 'Haven',
    description:
      'Mobile app and website helping communities recover from natural disasters by connecting NGOs with spontaneous volunteers.',
    tags: ['React Native', 'React', 'Redux'],
    thumb: 'haven-ss.png',
    thumbColor: 'bg-[#FAECE7]',
    thumbIcon: '🏠',
  },
  {
    name: 'Belong',
    description:
      'Platform connecting homeless youth in Santa Clara County with resources and community — enabling peer-to-peer information sharing for those who need it most.',
    tags: ['React Native', 'Redux'],
    thumb: 'belong.jpg',
    thumbColor: 'bg-[#EEEDFE]',
    thumbIcon: '🤲',
  },
  {
    name: 'DiVE',
    description:
      'C++ program using HTC Vive and Unreal Engine to generate immersive data galleries in real time — users provide an Excel sheet and explore their data in VR.',
    tags: ['C++', 'Unreal Engine', 'HTC Vive'],
    thumb: 'dive.jpeg',
    thumbColor: 'bg-[#E6F1FB]',
    thumbIcon: '🥽',
  },
  {
    name: 'Movie Poster Generation',
    description:
      'Python + tensorflow Model that uses tensorflow to create a deep convolutional generative adversial network (DCGAN) capable of generatingb elievable movie posters given a movie genre',
    tags: ['Python', 'TensorFlow', 'ML'],
    thumb: null,
    thumbColor: 'bg-[#EEEDFE]',
    thumbIcon: '✦',
  },
];

const ProjectCard = ({
  name,
  description,
  tags: projectTags,
  thumb,
  thumbColor,
  thumbIcon,
  anchorTop,
}: {
  name: string;
  description: string;
  tags: string[];
  thumb: string | null;
  thumbColor: string;
  thumbIcon: string;
  anchorTop?: boolean;
}) => (
  <div className="flex flex-col rounded-xl border border-gray-100 bg-white overflow-hidden">
    <div
      className={`h-36 flex items-center justify-center text-4xl ${thumb ? '' : thumbColor}`}
    >
      {thumb ? (
        <img
          src={thumb}
          alt={name}
          className={`w-full h-full object-cover ${anchorTop ? 'object-top' : ''}`}
        />
      ) : (
        <span>{thumbIcon}</span>
      )}
    </div>
    <div className="flex flex-col gap-2 p-4 flex-1">
      <p className="text-sm font-semibold text-gray-900">{name}</p>
      <p className="text-xs text-gray-500 leading-relaxed flex-1">
        {description}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {projectTags.map((tag) => (
          <span
            key={tag}
            className={`text-xs py-0.5 px-2.5 rounded-full ${getTagStyle(tag)}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export const ProjectsSection = () => {
  return (
    <section
      className="w-full py-16 md:py-24 px-6 md:px-16 bg-[#F7F5F2]"
      id="projects"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Projects
        </p>

        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            At work
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {workProjects.map((p) => (
              <ProjectCard key={p.name} {...p} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            At Stanford
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {stanfordProjects.map((p) => (
              <ProjectCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
