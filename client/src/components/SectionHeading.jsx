import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { Ornament } from './Icons';

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  actionTo,
  light = false,
  center = false,
  ornament = true,
}) {
  return (
    <Reveal className={`section-head ${center ? 'section-head--center' : ''} ${light ? 'section-head--light' : ''}`}>
      <div className="section-head__main">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="section-head__title">{title}</h2>}
        {ornament && <Ornament className="section-head__ornament" />}
        {lead && <p className="section-head__lead">{lead}</p>}
      </div>
      {action && actionTo && (
        <Link to={actionTo} className="text-link section-head__action">
          {action} <ArrowRight size={15} strokeWidth={1.5} />
        </Link>
      )}
      {action && !actionTo && <div className="section-head__action">{action}</div>}
    </Reveal>
  );
}
