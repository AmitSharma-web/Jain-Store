import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TextileArt from '../components/TextileArt';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="notfound__art" aria-hidden="true">
        <TextileArt palette="emerald" motif="weave" type={null} seal={false} frame={false} />
      </div>
      <div className="container notfound__inner">
        <p className="eyebrow eyebrow--light">A loose thread</p>
        <h1>404</h1>
        <h2>This page has wandered off.</h2>
        <p>
          The piece you were looking for may have moved. Let us take you back to the
          collection.
        </p>
        <Link to="/" className="btn btn--gold">
          <ArrowLeft size={15} strokeWidth={1.6} /> Back to the house
        </Link>
      </div>
    </section>
  );
}
