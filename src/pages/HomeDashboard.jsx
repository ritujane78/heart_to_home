import { ArrowDown, ArrowUpRight, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { useState } from 'react';
import Step from '../components/Step.jsx';
import heroImage from '../assets/images/hth8-home.jpg';
import heroImageDesktop from '../assets/images/hth8-desktop-1_5mb.jpg';
import framedFamilyImage from '../assets/images/hth2-home.jpg';
import framedCallImage from '../assets/images/hth3-home.jpg';
import hth9 from '../assets/images/hth9-home.jpg';

const trustItems = [
  'Verified service providers',
  'Secure international payments',
  'Transparent pricing',
  'Service tracking',
  'Customer support',
  'A trusted healthcare network'
];

function HomeDashboard({ onBrowse }) {
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);

  return (
    <div className="home-page">
      <link rel="preload" as="image" href={heroImage} fetchPriority="high" />
      <link rel="preload" as="image" href={heroImageDesktop} media="(min-width: 701px)" fetchPriority="high" />
      <section className="home-hero" aria-labelledby="home-title">
        <div className={`hero-media${heroImageLoaded ? ' is-loaded' : ''}`} aria-busy={!heroImageLoaded}>
          <img className="hero-media-preview" src={heroImage} alt="" aria-hidden="true" decoding="async" />
          <picture>
            <source media="(min-width: 701px)" srcSet={heroImageDesktop} />
            <img
              src={heroImage}
              alt="Parents in Nepal video calling with their family"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onLoad={() => setHeroImageLoaded(true)}
            />
          </picture>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">For Nepali families, wherever you are</p>
          <div className="hero-title-frame">
            <h1 id="home-title">Care that <span className="hero-title-phrase">feels close,</span> wherever life takes you.</h1>
          </div>
          <p className="hero-intro">
            Send thoughtful healthcare to the people you love in Nepal. Choose trusted services for
            parents, grandparents, and family back home, from anywhere in the world.
          </p>
          <div className="hero-photo-pair" aria-label="Family moments">
            <figure className="hero-photo-frame hero-photo-frame-family">
              <img src={framedFamilyImage} alt="A daughter caring for her parents at home" loading="eager" decoding="async" />
            </figure>
            <figure className="hero-photo-frame hero-photo-frame-call">
              <img src={framedCallImage} alt="Parents smiling during a video call" loading="eager" decoding="async" />
            </figure>
          </div>
          <div className="hero-actions">
            <button className="primary-action" type="button" onClick={onBrowse}>
              <Stethoscope aria-hidden="true" />
              <span className="hero-label-mobile">Explore</span>
              <span className="hero-label-wide">Explore services</span>
              <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
          <div className="hero-note"><HeartHandshake aria-hidden="true" /> A little care can mean everything.</div>
        </div>

        <a className="hero-scroll" href="#how-it-works"><ArrowDown aria-hidden="true" /> How it works</a>
      </section>

      <section className="process-panel" id="how-it-works" aria-labelledby="steps-title">
        <div className="process-heading">
          <p className="eyebrow">Thoughtful gifting, made simple</p>
          <h2 id="steps-title">How gifting works</h2>
          <p>Four easy steps bring trusted care a little closer to home.</p>
        </div>
        <div className="steps">
          <Step number="1" title="Choose care" text="Pick one or more health services from verified Kathmandu clinics." />
          <Step number="2" title="Add recipient" text="Tell us who the service is for and include a warm personal message." />
          <Step number="3" title="Pay securely" text="Review your gift and complete payment securely from abroad." />
          <Step number="4" title="Stay in the loop" text="Heart to Home shares updates after the appointment is scheduled." />
        </div>
      </section>

      <section className="why-section" aria-labelledby="why-title">
        <div className="why-visual"><img src={hth9} alt="A caring moment between family members" /></div>
        <div className="why-heading">
          <p className="eyebrow">Miles apart. Always close.</p>
          <h2 id="why-title">Why Heart to Home?</h2>
        </div>
        <div className="why-copy">
          <p>Being far away shouldn’t mean being far from the moments that matter. Heart to Home helps you turn love into practical, trusted care for the people who raised you and the family you miss.</p>
          <p>Choose a service, send a personal note, and feel connected to their care, wherever you call home.</p>
          <button className="why-link" type="button" onClick={onBrowse}>Find a service <ArrowUpRight aria-hidden="true" /></button>
        </div>
      </section>

      <section className="trust-section" aria-labelledby="trust-title">
        <div className="trust-heading">
          <p className="eyebrow">Care with confidence</p>
          <h2 id="trust-title">Here for you and your family</h2>
        </div>
        <div className="trust-grid">
          {trustItems.map((item) => (
            <div className="trust-item" key={item}><ShieldCheck aria-hidden="true" /><span>{item}</span></div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomeDashboard;
