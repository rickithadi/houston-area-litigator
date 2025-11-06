import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeroProps {
  heading: string;
  subheading: string;
  fullText: string;
  cta: {
    html: string;
    links: Array<{ text: string; href: string }>;
  };
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  heading,
  subheading,
  fullText,
  cta,
  backgroundImage,
}) => {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">{heading}</h1>
          <div
            className="mb-5 text-2xl"
            dangerouslySetInnerHTML={{ __html: subheading }}
          ></div>
          <p className="mb-5">{fullText}</p>
          <div className="btn-group">
            {cta.links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary btn-outline"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;