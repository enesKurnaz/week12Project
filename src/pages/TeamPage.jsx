import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import gokhanImg from '../assets/gokhan.jpg';
import enesImg from '../assets/enes.jpg';

const teamMembers = [
  {
    id: 1,
    name: 'Gökhan Özdemir',
    role: 'Project Manager',
    image: gokhanImg,
  },
  {
    id: 2,
    name: 'Enes Murat Kurnaz',
    role: 'Full Stack Developer',
    image: enesImg,
  },
  {
    id: 3,
    name: 'Jerome Bell',
    role: 'Frontend Developer',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Floyd Miles',
    role: 'Backend Developer',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Brooklyn Simmons',
    role: 'UI/UX Designer',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Ronald Richards',
    role: 'QA Engineer',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  },
];

function SocialIcons({ className = 'text-primary' }) {
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`}>
      <a href="#" aria-label="Facebook" className="hover:opacity-75 transition-opacity">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </a>
      <a href="#" aria-label="Instagram" className="hover:opacity-75 transition-opacity">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
        </svg>
      </a>
      <a href="#" aria-label="Twitter" className="hover:opacity-75 transition-opacity">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.05 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
        </svg>
      </a>
    </div>
  );
}

export default function TeamPage() {
  return (
    <div className="w-full flex flex-col bg-white">
      {/* 1. Üst Başlık ve Breadcrumb */}
      <section className="w-full bg-white py-14 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4">
          <span className="text-sm lg:text-base font-bold text-muted tracking-wider uppercase">
            WHAT WE DO
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-dark leading-tight">
            Innovation tailored for you
          </h1>

          <nav className="flex items-center gap-3 text-sm font-bold pt-2">
            <Link to="/" className="text-dark hover:opacity-80">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <span className="text-muted">Team</span>
          </nav>
        </div>
      </section>

      {/* 2. Takım Üyeleri */}
      <section className="w-full bg-light-gray py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-14">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-md">
            <h2 className="text-4xl font-bold text-dark">Meet Our Team</h2>
            <p className="text-sm text-muted leading-relaxed">
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </p>
          </div>

          <div className="w-full flex flex-wrap justify-center gap-8">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="w-full sm:w-[46%] lg:w-[30%] flex flex-col items-center bg-white shadow-xs overflow-hidden"
              >
                <div className="w-full h-[320px] lg:h-[290px] overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="w-full flex flex-col items-center text-center gap-2.5 py-7 px-5">
                  <h3 className="text-base font-bold text-dark">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-muted">{member.role}</p>
                  <div className="pt-1">
                    <SocialIcons />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Alt CTA Bölümü */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center gap-7">
          <h2 className="text-4xl font-bold text-dark leading-snug">
            Start your 14 days free trial
          </h2>
          <p className="text-sm text-muted max-w-md leading-relaxed">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            RELIT official consequent.
          </p>
          <Link
            to="/contact"
            className="bg-primary hover:opacity-90 text-white text-sm font-bold px-10 py-4 rounded transition-opacity"
          >
            Try it free now
          </Link>
          <div className="pt-2">
            <SocialIcons className="text-dark" />
          </div>
        </div>
      </section>
    </div>
  );
}