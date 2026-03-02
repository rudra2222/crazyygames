import React from 'react';

const PromoBanner = ({ href, src, alt }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="content-center block rounded-xl overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(0,89,255,0.3)] transition-all duration-300 group bg-surface border border-border"
    >
        <img
            src={src}
            alt={alt}
            className="w-full h-auto object-contain p-2 transform group-hover:scale-105 transition-transform duration-500"
        />
    </a>
);

export default PromoBanner;
