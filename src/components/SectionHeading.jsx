export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', children }) {
  return (
    <div className={`mb-10 flex flex-col gap-3 sm:mb-12 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl font-semibold leading-tight text-maroon-800 sm:text-4xl">{title}</h2>
      <div className={`h-px w-16 bg-gradient-to-r ${align === 'center' ? 'from-transparent via-gold to-transparent' : 'from-gold to-transparent'}`} />
      {subtitle && <p className="max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">{subtitle}</p>}
      {children}
    </div>
  );
}
