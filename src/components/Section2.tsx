import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section2Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section2: React.FC<Section2Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-brand-1 sm:text-4xl">
              {heading}
            </h2>
            <p className="text-base text-brand-2 sm:text-lg">{content}</p>
            <div className="flex flex-wrap gap-4">
              {links.map((link, index) => (
                <Link
                  key={index}
                  to={link.href}
                  className="inline-flex items-center rounded-md bg-brand-1 px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-2 focus:outline-none focus:ring-2 focus:ring-brand-1 focus:ring-offset-2"
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="rounded-md shadow-md transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-1 focus:ring-offset-2"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full rounded-md object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;