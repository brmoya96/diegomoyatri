// Título de página con la misma línea visual de la portada.
export default function PageIntro({
  kicker,
  title,
  children,
  className = "pt-6 md:pt-10",
}: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="m-0 text-[11px] md:text-xs uppercase tracking-[0.28em] text-red-300">{kicker}</p>
      <h1 className="m-0 mt-3 text-[38px] leading-[1] md:text-6xl font-extrabold tracking-tight text-white">{title}</h1>
      {children && (
        <div className="mt-4 max-w-[680px] text-[15px] md:text-lg leading-relaxed text-white/75">{children}</div>
      )}
    </div>
  );
}
