// Ejemplos mostrados en las tarjetas. Las cifras son prudentes y orientativas
// (cotizaciones de finales de 2026: oro ≈ 109 €/g). Revisar periódicamente.
const onza = { img: 'onza', name: 'Onza de oro (8 escudos)', est: '2.500 – 4.000 €', href: '/monedas#oro' };
const cien = { img: 'cien', name: '100 pesetas de oro de 1897', est: '3.000 – 4.000 €', href: '/monedas#oro' };
const escudos = { img: 'dosEscudos', name: '2 escudos de oro', est: '600 – 1.000 €', href: '/monedas#oro' };
const real8 = { img: 'real8', name: 'Real de a ocho de busto', est: '50 – 200 €', href: '/monedas#reales' };
const reales = { img: 'reales', name: 'Real de a ocho columnario', est: '150 – 500 €', href: '/monedas#reales' };
const duro12 = { img: 'duro12', name: '5 pesetas de Alfonso XII', est: '25 – 90 €', href: '/monedas#plata' };
const duro13 = { img: 'duro13', name: '5 pesetas de Alfonso XIII', est: '25 – 90 €', href: '/monedas#plata' };
const peseta33 = { img: 'peseta1933', name: '1 peseta de plata de 1933', est: '5 – 25 €', href: '/monedas#republica' };
const peseta37 = { img: 'peseta1937', name: '1 peseta de 1937', est: '1 – 10 €', href: '/monedas#republica' };

const b1874 = { img: 'b1874', name: '50 pesetas de 1874', est: '300 – 1.500 €', href: '/billetes#siglo-xix', note: true };
const b100 = { img: 'b100', name: '100 pesetas de 1925', est: '3 – 40 €', href: '/billetes#alfonso-xiii', note: true };
const b50 = { img: 'b50', name: '50 pesetas de 1928', est: '5 – 60 €', href: '/billetes#alfonso-xiii', note: true };
const b25 = { img: 'b25', name: '25 pesetas de 1928', est: '3 – 50 €', href: '/billetes#alfonso-xiii', note: true };
const civil = { img: 'bcivil', name: 'Billete de Figueres, 1937', est: '5 – 60 €', href: '/billetes#republica', note: true };
const franco = { img: 'bfranco', name: 'Billetes de 1 peseta (1951-1953)', est: '1 – 15 €', href: '/billetes#franquismo', note: true };

export const pieces = {
  home: [onza, cien, reales, duro12, b1874, b100],
  coins: [onza, cien, escudos, real8, reales, duro12, duro13, peseta33, peseta37],
  notes: [b1874, b100, b50, b25, civil, franco],
};
