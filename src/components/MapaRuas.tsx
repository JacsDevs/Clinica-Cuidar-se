import { clinica } from "@/content/clinica";

// Desenho das ruas em volta da clínica (dados do OpenStreetMap), sem carregar
// nenhum script de mapa.
const RUAS = [
  "286,442 340,430 400,412 520,379 658,343",
  "658,366 690,353 800,335 875,321",
  "560,471 645,453 692,441",
  "286,624 400,607 480,586 575,563 720,526 736,521",
  "346,331 500,293",
  "408,541 526,512",
  "398,481 508,455",
  "360,286 385,420 410,540 425,602",
  "340,450 376,610",
  "645,286 660,360 692,450 720,560 735,612 762,716",
  "752,286 764,340",
  "802,350 808,420 818,505 842,588 874,716",
  "617,637 740,612 830,589 875,578",
  "808,411 875,399",
  "420,606 447,716",
  "356,617 386,716",
  "312,622 330,716",
  "683,626 692,672",
  "815,594 838,716",
  "845,286 852,325",
];
const AVENIDA = "506,286 520,330 548,430 575,530 600,630 628,716";

export default function MapaRuas() {
  return (
    <div className="relative h-[390px] overflow-hidden rounded-[28px] bg-[#dfe3d5] leading-[1.2]">
      {/* O desenho é posicionado pelo alfinete (46,4% × 57,6%) e sempre cobre a moldura. */}
      <a
        href={clinica.mapaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[60%] left-[45%] block w-[max(579px,108%)] -translate-x-[46.4%] -translate-y-[57.6%]"
      >
        <svg viewBox="290 290 580 422" aria-hidden className="block h-auto w-full">
          <path d="M725 358L787 352L797 438L734 446Z" fill="#B9C3AB" />
          <path d="M536 690c-8-22 6-26 18-24s30 6 24 26-14 24-22 24-16-8-20-26z" fill="#CFD6C3" />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {RUAS.map((p) => <polyline key={p} points={p} stroke="#C3CBB6" strokeWidth="15" />)}
            {RUAS.map((p) => <polyline key={p} points={p} stroke="#FFF" strokeWidth="12" />)}
            <polyline points={AVENIDA} stroke="#B98F66" strokeWidth="25" />
            <polyline points={AVENIDA} stroke="#E3CBAA" strokeWidth="21" />
          </g>
          <g fontSize="13" fontWeight="600" fill="#4E2C13">
            <text transform="translate(513 306) rotate(74)" dy="5" fontSize="15" fontWeight="700">Nazeazeno Ferreira</text>
            <text transform="translate(602 557) rotate(-14)" dy="4">Tv. João Paulo Ribeiro</text>
            <text transform="translate(600 462) rotate(-12)" dy="4">Travessa C</text>
            <text transform="translate(420 406) rotate(-15)" dy="4">Travessa D</text>
            <rect x="549" y="633" width="18" height="18" rx="5" />
            <path d="M558 637v10M553 642h10" stroke="#FFF" strokeWidth="2.6" strokeLinecap="round" />
            <text x="541" y="640" textAnchor="end" fontSize="14" fontWeight="700">Hospital Santo</text>
            <text x="541" y="657" textAnchor="end" fontSize="14" fontWeight="700">Antônio Zaccaria</text>
            <rect x="590" y="493" width="22" height="22" rx="6" />
            <path d="M601 498.5v11M595.5 504h11" stroke="#FFF" strokeWidth="2.8" strokeLinecap="round" />
            <text x="619" y="501" fontSize="16" fontWeight="700">CAPS</text>
            <text x="619" y="518" fontSize="16" fontWeight="700">Infantil</text>
          </g>
        </svg>
        <span className="absolute top-[57.6%] left-[46.4%] -translate-x-1/2 -translate-y-full">
          <span className="absolute top-1 right-[calc(100%+4px)] rounded-full bg-cafe px-4 py-[7px] text-[17px] font-bold whitespace-nowrap text-white">
            Cuidar-se<span className="sr-only">: abrir a localização no Google Maps</span>
          </span>
          <svg width="42" height="53" viewBox="0 0 38 48" aria-hidden>
            <path d="M19 47S36 31 36 18.5a17 17 0 0 0-34 0C2 31 19 47 19 47z" fill="#4E2C13" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="19" cy="18.5" r="6.5" fill="#FFF" />
          </svg>
        </span>
      </a>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 left-0 rounded-tr-[10px] bg-white/85 py-[5px] pr-3 pl-[18px] text-[12px]"
      >
        © OpenStreetMap
      </a>
    </div>
  );
}
