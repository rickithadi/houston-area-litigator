import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section5Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section5: React.FC<Section5Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="py-16 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold text-brand-1 mb-4">{heading}</h2>
          <p className="text-brand-2 text-lg mb-8">{content}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <figure>
                  <img src={image.src} alt={image.alt} />
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-brand-1">Image {index + 1}</h3>
                  <div className="card-actions justify-end">
                    {links.map((link, linkIndex) => (
                      <Link
                        key={linkIndex}
                        to={link.href}
                        className="btn btn-primary btn-sm"
                      >
                        {link.text}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section5;