const footerColumns = [
  {
    title: 'Company Info',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Legal',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Features',
    links: ['Business Marketing', 'User Analytic', 'Live Chat', 'Unlimited Support'],
  },
  {
    title: 'Resources',
    links: ['IOS & Android', 'Watch a Demo', 'Customers', 'API'],
  },
];

export default function Footer() {
  return (
    <footer className="w-full flex flex-col bg-white">
      {/* Top Bandage + Social Strip */}
      <div className="w-full bg-[#FAFAFA] border-b border-[#E6E6E6]">
        <div className="max-w-6xl mx-auto px-8 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2 className="text-2xl font-bold text-[#252B42]">Bandage</h2>
          <div className="flex items-center gap-5 text-[#23A6F0]">
            <a href="#" aria-label="Facebook" className="hover:opacity-80">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-80">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:opacity-80">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.05 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Links + Subscribe */}
      <div className="w-full max-w-6xl mx-auto px-8 py-12 flex flex-col lg:flex-row justify-between gap-8">
        {footerColumns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <h3 className="text-base font-bold text-[#252B42] pb-1">
              {col.title}
            </h3>
            {col.links.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-bold text-[#737373] hover:text-[#252B42]"
              >
                {link}
              </a>
            ))}
          </div>
        ))}

        {/* Get In Touch */}
        <div className="flex flex-col gap-3 w-full lg:w-80">
          <h3 className="text-base font-bold text-[#252B42] pb-1">
            Get In Touch
          </h3>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full overflow-hidden rounded border border-[#E6E6E6]"
          >
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 bg-[#F9F9F9] px-4 py-3.5 text-sm text-[#737373] outline-none"
            />
            <button
              type="submit"
              className="bg-[#23A6F0] hover:bg-[#1a8cd8] text-white text-sm px-5 py-3.5 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-[#737373]">Lore imp sum dolor Amit</p>
        </div>
      </div>

      {/* Copyright Strip */}
      <div className="w-full bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-center lg:justify-start">
          <p className="text-sm font-bold text-[#737373] text-center lg:text-left">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}