import type { Saint } from '../types/saint';

interface SaintCardProps {
  saint: Saint;
}

export function SaintCard({ saint }: SaintCardProps) {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#722f37] to-[#1e3a5f] text-white p-6">
        <h1 className="text-3xl font-serif font-bold">{saint.name}</h1>
        {saint.title && (
          <p className="text-[#d4af37] mt-1 text-lg">{saint.title}</p>
        )}
        {(saint.birthYear || saint.deathYear) && (
          <p className="text-gray-300 text-sm mt-2">
            {saint.birthYear && `${saint.birthYear}`}
            {saint.birthYear && saint.deathYear && ' - '}
            {saint.deathYear && `${saint.deathYear}`}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Biography */}
        <section>
          <h2 className="text-xl font-serif font-semibold text-[#722f37] mb-3">
            Biography
          </h2>
          <p className="text-gray-700 leading-relaxed">{saint.biography}</p>
        </section>

        {/* Teachings */}
        <section>
          <h2 className="text-xl font-serif font-semibold text-[#722f37] mb-3">
            Key Teachings
          </h2>
          <ul className="space-y-2">
            {saint.teachings.map((teaching, index) => (
              <li key={index} className="flex items-start">
                <span className="text-[#d4af37] mr-2">✦</span>
                <span className="text-gray-700">{teaching}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Patron Saint Of */}
        {saint.patronOf && saint.patronOf.length > 0 && (
          <section>
            <h2 className="text-xl font-serif font-semibold text-[#722f37] mb-3">
              Patron Saint Of
            </h2>
            <div className="flex flex-wrap gap-2">
              {saint.patronOf.map((patron, index) => (
                <span
                  key={index}
                  className="bg-[#f5f5dc] text-[#1e3a5f] px-3 py-1 rounded-full text-sm"
                >
                  {patron}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Quotes */}
        {saint.quotes && saint.quotes.length > 0 && (
          <section className="bg-[#f5f5dc] rounded-xl p-4">
            <h2 className="text-xl font-serif font-semibold text-[#722f37] mb-3">
              Notable Quote
            </h2>
            {saint.quotes.map((quote, index) => (
              <blockquote
                key={index}
                className="text-gray-700 italic border-l-4 border-[#d4af37] pl-4"
              >
                "{quote}"
              </blockquote>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
