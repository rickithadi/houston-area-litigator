import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
  links: Array<{
    text: string;
    href: string;
  }>;
  id: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="hero py-16 bg-white">
      <div className="hero-content flex-col lg:flex-row">
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl font-bold text-brand-1">{heading}</h2>
          <p className="py-6 text-brand-2">{content}</p>
          <div className="card-actions">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary btn-sm mr-2"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="card shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <figure>
                  <img src={image.src} alt={image.alt} />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;