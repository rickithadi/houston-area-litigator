import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section4Props {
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

const Section4: React.FC<Section4Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="hero bg-base-100 py-16 md:py-24">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={index} className="rounded-lg shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-brand-1">{heading}</h2>
          <p className="text-brand-2">{content}</p>
          <div className="flex flex-wrap gap-4">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary btn-sm"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section4;