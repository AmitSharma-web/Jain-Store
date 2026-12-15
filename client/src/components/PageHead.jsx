import TextileArt from './TextileArt';
import Reveal from './Reveal';

export default function PageHead({ eyebrow, title, lead, children, palette = 'emerald', motif = 'weave' }) {
  return (
    <header className="page-head">
      <div className="page-head__art" data-parallax="0.3" aria-hidden="true">
        <TextileArt palette={palette} motif={motif} seal={false} frame={false} />
      </div>
      <div className="page-head__shade" aria-hidden="true" />
      <div className="container page-head__inner">
        <Reveal>
          {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
          <h1 className="page-head__title">{title}</h1>
          {lead && <p className="page-head__lead">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
