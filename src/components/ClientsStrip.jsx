export default function ClientsStrip() {
  return (
    <section className="w-full bg-light-gray py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 text-muted">
        {/* Hooli */}
        <span className="text-4xl font-extrabold tracking-tighter select-none">
          hooli
        </span>

        {/* Lyft */}
        <span className="text-4xl font-black tracking-tight select-none">
          lyft
        </span>

        {/* Feather / Hat Logo */}
        <svg
          className="w-16 h-12 fill-current"
          viewBox="0 0 64 48"
          aria-label="Pied Piper Hat"
        >
          <path d="M52 8c-7 2-15 8-22 15-8-3-18-2-24 4 8 2 14 7 18 13 11-2 22-8 28-17-2-2-4-3-7-4 3-4 6-8 7-11Z" />
        </svg>

        {/* Stripe */}
        <span className="text-4xl font-extrabold tracking-tight select-none">
          stripe
        </span>

        {/* AWS */}
        <div className="flex flex-col items-center leading-none select-none">
          <span className="text-3xl font-bold tracking-tight">aws</span>
          <svg className="w-14 h-4 stroke-current fill-none" viewBox="0 0 60 16">
            <path
              d="M4 4c14 10 34 10 48 1"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M46 3l7 1-3 6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Reddit */}
        <svg
          className="w-14 h-14 fill-current"
          viewBox="0 0 24 24"
          aria-label="Reddit"
        >
          <path d="M14.238 15.348c.085.084.085.221 0 .306-.465.462-1.194.687-2.231.687l-.008-.002-.008.002c-1.036 0-1.766-.225-2.231-.688-.085-.084-.085-.221 0-.305.084-.084.222-.084.307 0 .379.377 1.008.561 1.924.561l.008.002.008-.002c.915 0 1.544-.184 1.924-.561.085-.084.223-.084.307 0zm-3.44-2.418c0-.507-.414-.919-.922-.919-.509 0-.923.412-.923.919 0 .506.414.918.923.918.508 0 .922-.412.922-.918zm13.202-.93c0 6.627-5.373 12-12 12s-12-5.373-12-12 5.373-12 12-12 12 5.373 12 12zm-5-.129c0-.851-.695-1.543-1.55-1.543-.417 0-.795.167-1.074.435-1.056-.695-2.485-1.137-4.066-1.194l.865-2.724 2.343.549-.003.034c0 .696.569 1.262 1.268 1.262.699 0 1.267-.566 1.267-1.262s-.568-1.262-1.267-1.262c-.537 0-.994.335-1.179.804l-2.525-.592c-.11-.027-.223.037-.257.145l-.965 3.038c-1.656.02-3.155.466-4.258 1.181-.277-.255-.644-.415-1.05-.415-.854.001-1.549.693-1.549 1.544 0 .566.311 1.056.768 1.325-.03.164-.05.331-.05.5 0 2.281 2.805 4.137 6.253 4.137s6.253-1.856 6.253-4.137c0-.16-.017-.317-.044-.472.486-.261.82-.766.82-1.353zm-4.872.141c-.509 0-.922.412-.922.919 0 .506.414.918.922.918s.922-.412.922-.918c0-.507-.413-.919-.922-.919z" />
        </svg>
      </div>
    </section>
  );
}