interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  tagline?: string;
}

export function PageHeader({ kicker, title, description, tagline }: PageHeaderProps) {
  return (
    <div className="page-header">
      <span className="section-kicker">{kicker}</span>
      <h1>{title}</h1>
      {tagline ? <p className="page-header__tagline">{tagline}</p> : null}
      <p>{description}</p>
    </div>
  );
}
