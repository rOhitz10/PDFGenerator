import React from 'react';

export default function TermsAndConditions() {
  return (
    <section className="mt-8 px-8">
      {/* Heading */}
      <h2 className="text-xl font-bold">
        Terms and <span className="text-[#680099]">Conditions</span>
      </h2>

      {/* Link */}
      <a
        href="#"
        className="block mt-3 text-[#2F80ED] underline text-base font-medium hover:text-blue-800 transition-colors"
      >
        View all terms and conditions
      </a>
    </section>
  );
}
