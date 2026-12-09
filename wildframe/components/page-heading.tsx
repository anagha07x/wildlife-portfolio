type PageHeadingProps = { kicker: string; title: React.ReactNode; intro: string };

export function PageHeading({ kicker, title, intro }: PageHeadingProps) {
  return <header className="archive-heading"><span className="section-kicker">{kicker}</span><h1>{title}</h1><p>{intro}</p></header>;
}
