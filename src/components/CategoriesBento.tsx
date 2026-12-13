import React from 'react';
import macetaBulbasaurImg from '../assets/images/maceta_bulbasaur_3d_1797171674495.jpg';

interface CategoriesBentoProps {
  onSelectCategory: (categorySlug: string) => void;
}

export const CategoriesBento: React.FC<CategoriesBentoProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      slug: 'mates-3d',
      kicker: 'Térmicos Poliméricos',
      title: 'Mates 3D',
      description: 'Luffy, Darth Vader y diseños con interior higiénico desmontable.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRsL-FGESuxgUpFTNBi16rdtCAdd1xc4tCQZ398yyKizHUqiBnuzLJU4014M8adtAx3eVpi2rAPhOscHQaMiPbK7Qt87eXRYNQziD_oskNB6KHUafSepRWuBWS-vygalEsQBvSv6d6OyYTpcbs-J7Hzg3JYCkn1VwO-ayD6uRGThO7pJXv7edQe8ate3BNnU4syU6iZYIHHUvyXlnta01wbw706An5qQe42MfhlizMvgrs0X9Jf25fPg',
      cta: 'Ver mates',
    },
    {
      slug: 'soportes-y-stands',
      kicker: 'Setup Upgrade',
      title: 'Soportes Gamer',
      description: 'Stands para joysticks PS5, Xbox y smartphones con base estable.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ5sZcfueeeoMAppb69KxpI4ILzC2qmqjkAlN5OQh_0x2jNAr5ciweUuIcbf0yYz3Luh8pOvff8cglMpAyHhU46m7pu1cI9FXCBNqNzau3rwSe8-U8bxju4HlLlJK3F5oXrP2FZNWBKHtVuCejXRIjBUSiJ4jKWPQF4K92cCawZs2H2pk61SFr38Lf0G38uUQbdpGuq5-72B4TxRWg3YbVbThL-uXxA2EbE_OpmqyMIVYsZEaL-q1l9w',
      cta: 'Ver soportes',
    },
    {
      slug: 'figuras-gran-escala',
      kicker: 'Estatuas 1.30m',
      title: 'Gran Escala',
      description: 'Piezas imponentes de Goku, Gohan SS2 y dioramas de 65 cm.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZAvqrYErrIXa7FlANNzCANXithjQV_CkJy9xq_ciwFj4akoiCHiQwHoewSy4pJwZdhUkRSso_PIP1pvW-RA_s6pmo0aV6INsPN-xOR6pzFOXUhStob2tQYJzCCAAf8bSapDNSnI-0Rp91K05hs8XB9uL-SY8qQrzNoo9tFqgHCkjwebbkAN9D3_k6R4LhXEy_Iq0RmFDCSGcJL7_8V6XI2OLtcXhBbKJjp2Df_SCC39NpYMgwrA8_GQ',
      cta: 'Ver gigantes',
    },
    {
      slug: 'macetas',
      kicker: 'Deco Botánica',
      title: 'Macetas & Lámparas',
      description: 'Macetas low-poly Bulbasaur, Baby Groot y lámparas LED USB.',
      image: macetaBulbasaurImg,
      cta: 'Ver macetas',
    },
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 w-full">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="text-[#00E599] text-xs font-semibold tracking-wide block">
            Líneas de producción
          </span>
          <h2 className="text-headline-lg text-[#F8FAFC] mt-1">
            Colecciones Principales
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className="relative h-72 rounded-xl overflow-hidden group bg-[#151922] p-5 flex flex-col justify-end text-left border border-[#242B38] hover:border-[#364054] transition-colors cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${cat.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/65 to-transparent" />
            <div className="relative z-10">
              <span className="text-[11px] font-medium text-[#7df4ff] block mb-1">
                {cat.kicker}
              </span>
              <h3 className="text-xl font-bold text-white">{cat.title}</h3>
              <p className="text-xs text-[#94A3B8] mt-1 line-clamp-2">
                {cat.description}
              </p>
              <div className="flex items-center gap-1 text-[#FF4D52] text-xs font-semibold mt-3 group-hover:translate-x-1 transition-transform">
                <span>{cat.cta}</span>
                <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
