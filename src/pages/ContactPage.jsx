const leftOffices = [
  {
    city: 'Paris',
    street: '1901 Thorn ridge Cir.',
    postal: '75000 Paris',
    phone: '+451 215 215',
    fax: '+451 215 215',
  },
  {
    city: 'Berlin',
    street: '4140 Parker Rd.',
    postal: '75000 Paris',
    phone: '+451 215 215',
    fax: '+451 215 215',
  },
];

const rightOffices = [
  {
    city: 'New York',
    street: '2715 Ash Dr. San Jose,',
    postal: '75000 Paris',
    phone: '+451 215 215',
    fax: '+451 215 215',
  },
  {
    city: 'London',
    street: '3517 W. Gray St. Utica,',
    postal: '75000 Paris',
    phone: '+451 215 215',
    fax: '+451 215 215',
  },
];

function OfficeCard({ office }) {
  return (
    <div className="flex flex-col gap-3 text-white w-full max-w-[230px]">
      <h3 className="text-2xl font-bold">{office.city}</h3>
      <p className="text-base font-medium leading-snug">{office.street}</p>
      <div className="w-14 h-0.5 bg-primary my-1" />
      <p className="text-sm font-bold">{office.postal}</p>
      <p className="text-sm font-bold">Phone : {office.phone}</p>
      <p className="text-sm font-bold">Fax : {office.fax}</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="relative w-full min-h-[720px] bg-[#004A60] flex items-center overflow-hidden">
      {/* Arka Plan Görseli */}
      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80"
        alt="Contact Us Background"
        className="absolute inset-0 w-full h-full object-cover object-right lg:object-top"
      />

      {/* Koyu Turkuaz -> Açık Mavi Degrade Katmanı */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#022E3D]/95 via-[#03617A]/80 to-[#00B5DC]/35" />

      {/* Ana İçerik */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 py-20 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
        {/* Sol Blok: Başlık, Açıklama ve Buton */}
        <div className="w-full lg:w-[42%] flex flex-col items-center text-center lg:items-start lg:text-left gap-6 text-white">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-wide">
            CONTACT US
          </h1>
          <p className="text-sm lg:text-base text-white/90 max-w-xs leading-relaxed">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>
          <a
            href="#offices"
            className="bg-primary hover:opacity-90 text-white text-sm font-bold px-10 py-4 rounded transition-opacity"
          >
            CONTACT US
          </a>
        </div>

        {/* Sağ Blok: Ofis Kartları (Mobilde Alt Alta, Masaüstünde 2 Flex Sütun) */}
        <div
          id="offices"
          className="w-full lg:w-[52%] flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-10"
        >
          <div className="flex flex-col gap-12 w-full items-center lg:items-start">
            {leftOffices.map((office) => (
              <OfficeCard key={office.city} office={office} />
            ))}
          </div>

          <div className="flex flex-col gap-12 w-full items-center lg:items-start">
            {rightOffices.map((office) => (
              <OfficeCard key={office.city} office={office} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}