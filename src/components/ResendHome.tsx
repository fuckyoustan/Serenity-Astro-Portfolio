import * as React from 'react';
import './ResendHome.css';
import NavigationAndHero from '../sections/navigation-and-hero/App.jsx';
import '../sections/navigation-and-hero/style.css';

interface Props {
  workHref: string;
  aboutHref: string;
  writingHref: string;
  contactHref: string;
  email: string;
  name: string;
  handle: string;
  introduction: string;
}

export default function ResendHome(props: Props) {
  return (
    <div className="resend-home">
      <div className="navigation-and-hero-root"><NavigationAndHero {...props} /></div>
    </div>
  );
}
