import posterBearImg from '../assets/images/poster_bear_kitchen_1797593282243.jpg';
import posterDuneImg from '../assets/images/poster_dune_desert_1797593283406.jpg';
import posterOppenheimerImg from '../assets/images/poster_oppenheimer_atomic_1797593281481.jpg';
import posterParasiteImg from '../assets/images/poster_parasite_architecture_1797593283391.jpg';
import posterSeveranceImg from '../assets/images/poster_severance_office_1797593281973.jpg';
import posterShogunImg from '../assets/images/poster_shogun_samurai_1797593281709.jpg';

export type MediaType = 'pelicula' | 'serie';

export type CinemaCategory =
  | 'Ciencia Ficción'
  | 'Drama'
  | 'Thriller'
  | 'Histórico'
  | 'Animación'
  | 'Comedia negra'
  | 'Clásicos'
  | 'Terror';

export const CINEMA_CATEGORIES: CinemaCategory[] = [
  'Ciencia Ficción',
  'Drama',
  'Thriller',
  'Histórico',
  'Animación',
  'Comedia negra',
  'Clásicos',
  'Terror',
];

export interface SubscriptionPlan {
  planName: string;
  monthlyPrice: string;
  annualPrice: string;
  annualSavingNote: string;
  quality: string;
  screens: string;
}

export interface StreamingPlatform {
  id: string;
  name: string;
  shortCode: string;
  accentColor: string;
  subscribeUrl: string;
  tagline: string;
  plans: SubscriptionPlan[];
}

export const PLATFORMS: Record<string, StreamingPlatform> = {
  max: {
    id: 'max',
    name: 'Max',
    shortCode: 'MAX',
    accentColor: '#3B82F6',
    subscribeUrl: 'https://www.max.com/es/es',
    tagline: 'Catálogo HBO, Warner Bros., DC y cine de estudio.',
    plans: [
      {
        planName: 'Estándar',
        monthlyPrice: '9,99 € / mes',
        annualPrice: '99,90 € / año',
        annualSavingNote: 'Ahorras 16% frente al pago mensual',
        quality: 'Full HD 1080p',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Premium',
        monthlyPrice: '13,99 € / mes',
        annualPrice: '139,00 € / año',
        annualSavingNote: 'Ahorras 17% con suscripción anual',
        quality: '4K UHD · Dolby Atmos',
        screens: '4 dispositivos a la vez',
      },
    ],
  },
  netflix: {
    id: 'netflix',
    name: 'Netflix',
    shortCode: 'NFX',
    accentColor: '#E11D48',
    subscribeUrl: 'https://www.netflix.com/es/signup',
    tagline: 'Producciones originales, cine internacional y series globales.',
    plans: [
      {
        planName: 'Estándar con anuncios',
        monthlyPrice: '6,99 € / mes',
        annualPrice: '83,88 € / año (pago mensual)',
        annualSavingNote: 'Facturación exclusivamente mensual',
        quality: 'Full HD 1080p',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Estándar',
        monthlyPrice: '13,99 € / mes',
        annualPrice: '167,88 € / año (pago mensual)',
        annualSavingNote: 'Sin anuncios · Descargas offline',
        quality: 'Full HD 1080p',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Premium',
        monthlyPrice: '19,99 € / mes',
        annualPrice: '239,88 € / año (pago mensual)',
        annualSavingNote: 'Máxima calidad audiovisual',
        quality: '4K Ultra HD · HDR · Audio espacial',
        screens: '4 dispositivos a la vez',
      },
    ],
  },
  prime: {
    id: 'prime',
    name: 'Prime Video',
    shortCode: 'PRV',
    accentColor: '#0EA5E9',
    subscribeUrl: 'https://www.primevideo.com/offers/nonprimehomepage/ref=dv_web_force_root',
    tagline: 'Suscripción incluida en Amazon Prime y tienda de estreno digital.',
    plans: [
      {
        planName: 'Prime con anuncios',
        monthlyPrice: '4,99 € / mes',
        annualPrice: '49,90 € / año',
        annualSavingNote: 'Ahorras 16% con el plan anual',
        quality: '4K UHD · HDR10+',
        screens: '3 dispositivos a la vez',
      },
      {
        planName: 'Prime sin anuncios',
        monthlyPrice: '6,98 € / mes',
        annualPrice: '73,78 € / año',
        annualSavingNote: 'Incluye complemento sin publicidad',
        quality: '4K UHD · Dolby Vision',
        screens: '3 dispositivos a la vez',
      },
    ],
  },
  appletv: {
    id: 'appletv',
    name: 'Apple TV+',
    shortCode: 'ATV',
    accentColor: '#E4E4E7',
    subscribeUrl: 'https://tv.apple.com/es',
    tagline: 'Series de autor y grandes producciones cinematográficas en 4K.',
    plans: [
      {
        planName: 'Suscripción individual',
        monthlyPrice: '9,99 € / mes',
        annualPrice: '99,00 € / año',
        annualSavingNote: 'Ahorras 17% pagando al año',
        quality: '4K Dolby Vision · Dolby Atmos',
        screens: 'Hasta 6 familiares compartidos',
      },
    ],
  },
  disney: {
    id: 'disney',
    name: 'Disney+',
    shortCode: 'D+',
    accentColor: '#06B6D4',
    subscribeUrl: 'https://www.disneyplus.com/es-es',
    tagline: 'FX, Searchlight Pictures, Pixar, Star y grandes estrenos.',
    plans: [
      {
        planName: 'Estándar con anuncios',
        monthlyPrice: '5,99 € / mes',
        annualPrice: '71,88 € / año (pago mensual)',
        annualSavingNote: 'Solo modalidad mensual',
        quality: 'Full HD 1080p',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Estándar',
        monthlyPrice: '9,99 € / mes',
        annualPrice: '99,90 € / año',
        annualSavingNote: '2 meses gratis con el plan anual',
        quality: 'Full HD 1080p · 5.1',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Premium',
        monthlyPrice: '13,99 € / mes',
        annualPrice: '139,90 € / año',
        annualSavingNote: '2 meses gratis con el plan anual',
        quality: '4K UHD · Dolby Atmos',
        screens: '4 dispositivos a la vez',
      },
    ],
  },
  filmin: {
    id: 'filmin',
    name: 'Filmin',
    shortCode: 'FLM',
    accentColor: '#10B981',
    subscribeUrl: 'https://www.filmin.es/suscripcion',
    tagline: 'La plataforma de referencia para cine de autor, clásicos y festivales.',
    plans: [
      {
        planName: 'Suscripción Básica',
        monthlyPrice: '9,99 € / mes',
        annualPrice: '84,00 € / año',
        annualSavingNote: 'Ahorras un 30% con el pase anual',
        quality: 'HD 1080p · V.O.S.E. y doblado',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Suscripción Plus',
        monthlyPrice: '14,99 € / mes',
        annualPrice: '134,00 € / año',
        annualSavingNote: 'Incluye vales mensuales para estrenos Premier',
        quality: 'HD 1080p · Colecciones curadas',
        screens: '2 dispositivos a la vez',
      },
    ],
  },
  movistar: {
    id: 'movistar',
    name: 'Movistar Plus+',
    shortCode: 'M+',
    accentColor: '#2563EB',
    subscribeUrl: 'https://www.movistarplus.es/contratar',
    tagline: 'Estrenos comerciales, cine español y grandes series sin permanencia.',
    plans: [
      {
        planName: 'Movistar Plus+ OTT (cualquier operador)',
        monthlyPrice: '9,99 € / mes',
        annualPrice: '99,90 € / año',
        annualSavingNote: '2 meses gratis con la cuota anual',
        quality: 'HD / 4K en títulos seleccionados',
        screens: '2 reproducciones simultáneas',
      },
    ],
  },
  skyshowtime: {
    id: 'skyshowtime',
    name: 'SkyShowtime',
    shortCode: 'SKY',
    accentColor: '#6366F1',
    subscribeUrl: 'https://www.skyshowtime.com/es',
    tagline: 'Cine de Universal, Paramount, DreamWorks y clásicos históricos.',
    plans: [
      {
        planName: 'Estándar con anuncios',
        monthlyPrice: '4,99 € / mes',
        annualPrice: '39,99 € / año',
        annualSavingNote: 'Ahorras 33% con suscripción anual',
        quality: 'Full HD 1080p',
        screens: '1 dispositivo a la vez',
      },
      {
        planName: 'Estándar',
        monthlyPrice: '7,99 € / mes',
        annualPrice: '62,99 € / año',
        annualSavingNote: 'Ahorras 34% frente al pago mensual',
        quality: 'Full HD 1080p',
        screens: '2 dispositivos a la vez',
      },
      {
        planName: 'Prémium',
        monthlyPrice: '10,99 € / mes',
        annualPrice: '87,99 € / año',
        annualSavingNote: 'Ahorras 33% en cuota anual',
        quality: '4K UHD',
        screens: '5 dispositivos a la vez',
      },
    ],
  },
};

export interface TitlePlatformOffer {
  platformId: keyof typeof PLATFORMS;
  availabilityType: 'Incluida en suscripción' | 'Alquiler / Compra digital' | 'Incluida en catálogo Premier';
  extraCostNote?: string;
  audioQuality: string;
  languages: string;
}

export interface TypographicPosterTheme {
  bgFrom: string;
  bgTo: string;
  accent: string;
  motif: 'arch' | 'spiral' | 'prism' | 'eclipse' | 'frame' | 'grid';
  editionLabel: string;
}

export interface CatalogTitle {
  id: string;
  title: string;
  originalTitle: string;
  director: string;
  directorRole: string;
  type: MediaType;
  category: CinemaCategory;
  tags: CinemaCategory[];
  year: number;
  durationOrSeasons: string;
  country: string;
  synopsis: string;
  curatorialNote: string;
  mostWatchedRank: number | null;
  posterImage: string | null;
  posterTheme: TypographicPosterTheme;
  platforms: TitlePlatformOffer[];
}

export const CATALOG_TITLES: CatalogTitle[] = [
  {
    id: 'dune-parte-dos',
    title: 'Dune: Parte Dos',
    originalTitle: 'Dune: Part Two',
    director: 'Denis Villeneuve',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Ciencia Ficción',
    tags: ['Ciencia Ficción', 'Drama'],
    year: 2024,
    durationOrSeasons: '166 min',
    country: 'Estados Unidos / Canadá',
    synopsis:
      'Paul Atreides se une a Chani y a los Fremen mientras traza una senda de venganza contra los conspiradores que destruyeron a su familia. Ante el dilema entre el amor de su vida y el destino del universo conocido, intenta evitar un futuro terrible que solo él puede prever.',
    curatorialNote:
      'Fotografía monumental de Greig Fraser en formato 70 mm y diseño sonoro de referencia absoluta para disfrutar en pantalla grande o en 4K HDR.',
    mostWatchedRank: 1,
    posterImage: posterDuneImg,
    posterTheme: {
      bgFrom: '#2D1606',
      bgTo: '#09090B',
      accent: '#F59E0B',
      motif: 'eclipse',
      editionLabel: 'Edición 70 mm',
    },
    platforms: [
      {
        platformId: 'max',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,99 € · Compra 13,99 €',
        audioQuality: '4K UHD · HDR10+',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 4,99 € · Compra 13,99 €',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    originalTitle: 'Oppenheimer',
    director: 'Christopher Nolan',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Histórico',
    tags: ['Histórico', 'Drama', 'Thriller'],
    year: 2023,
    durationOrSeasons: '180 min',
    country: 'Estados Unidos / Reino Unido',
    synopsis:
      'Retrato vertiginoso del físico teórico J. Robert Oppenheimer, director del Proyecto Manhattan en Los Álamos, cuyo trabajo científico cambió el curso del siglo XX y desató un conflicto moral irreversible.',
    curatorialNote:
      'Montaje implacable de Jennifer Lame y partitura hipnótica de Ludwig Göransson en una obra que alterna el celuloide en color y el blanco y negro IMAX.',
    mostWatchedRank: 2,
    posterImage: posterOppenheimerImg,
    posterTheme: {
      bgFrom: '#29150A',
      bgTo: '#09090B',
      accent: '#FB923C',
      motif: 'prism',
      editionLabel: 'Archivo IMAX',
    },
    platforms: [
      {
        platformId: 'skyshowtime',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K UHD · 5.1',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,99 € · Compra 11,99 €',
        audioQuality: '4K UHD · HDR',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,99 € · Compra 13,99 €',
        audioQuality: '4K Dolby Vision',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'parasitos',
    title: 'Parásitos',
    originalTitle: 'Gisaengchung',
    director: 'Bong Joon-ho',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Thriller',
    tags: ['Thriller', 'Drama', 'Comedia negra'],
    year: 2019,
    durationOrSeasons: '132 min',
    country: 'Corea del Sur',
    synopsis:
      'Tanto Gi-taek como su familia están sin trabajo. Cuando su hijo mayor, Gi-woo, empieza a dar clases particulares en la mansión de la acomodada familia Park, las dos casas entrelazan sus destinos en una espiral imprevisible.',
    curatorialNote:
      'Palma de Oro en Cannes y ganadora de cuatro premios Óscar: una precisión arquitectónica puesta al servicio de la sátira social y el suspense puro.',
    mostWatchedRank: 3,
    posterImage: posterParasiteImg,
    posterTheme: {
      bgFrom: '#0E1F1D',
      bgTo: '#09090B',
      accent: '#34D399',
      motif: 'grid',
      editionLabel: 'Palma de Oro',
    },
    platforms: [
      {
        platformId: 'filmin',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. (Coreano) · Castellano',
      },
      {
        platformId: 'netflix',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. (Coreano) · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. (Coreano) · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'severance',
    title: 'Separación (Severance)',
    originalTitle: 'Severance',
    director: 'Ben Stiller',
    directorRole: 'Director y productor',
    type: 'serie',
    category: 'Ciencia Ficción',
    tags: ['Ciencia Ficción', 'Thriller', 'Drama'],
    year: 2022,
    durationOrSeasons: '2 temporadas · 19 episodios',
    country: 'Estados Unidos',
    synopsis:
      'Mark Scout dirige un equipo en Lumon Industries cuyos empleados se han sometido a un procedimiento quirúrgico de separación que divide por completo sus recuerdos entre la vida laboral y la vida personal.',
    curatorialNote:
      'Diseño de producción brutalista y simetría inquietante para una de las fábulas corporativas más originales de la televisión contemporánea.',
    mostWatchedRank: 1,
    posterImage: posterSeveranceImg,
    posterTheme: {
      bgFrom: '#0A221D',
      bgTo: '#09090B',
      accent: '#2DD4BF',
      motif: 'grid',
      editionLabel: 'Serie original',
    },
    platforms: [
      {
        platformId: 'appletv',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en catálogo Premier',
        extraCostNote: 'Acceso integrado mediante Apple TV+ en paquete ficción',
        audioQuality: '4K UHD',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'shogun',
    title: 'Shōgun',
    originalTitle: 'Shōgun',
    director: 'Frederick E.O. Toye',
    directorRole: 'Director principal',
    type: 'serie',
    category: 'Histórico',
    tags: ['Histórico', 'Drama'],
    year: 2024,
    durationOrSeasons: '1 temporada · 10 episodios',
    country: 'Estados Unidos / Japón',
    synopsis:
      'En el Japón del año 1600, al borde de una guerra civil que definirá un siglo, Lord Yoshii Toranaga lucha por su supervivencia mientras los consejos de regentes se alían en su contra y un misterioso barco europeo encalla en un pueblo pesquero.',
    curatorialNote:
      'Rigor histórico deslumbrante, dirección artística artesanal y actuaciones memorables encabezadas por Hiroyuki Sanada y Anna Sawai.',
    mostWatchedRank: 2,
    posterImage: posterShogunImg,
    posterTheme: {
      bgFrom: '#0F172A',
      bgTo: '#09090B',
      accent: '#60A5FA',
      motif: 'arch',
      editionLabel: 'FX / Edición 4K',
    },
    platforms: [
      {
        platformId: 'disney',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. (Japonés/Inglés) · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Disponible en compra digital por temporada',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'the-bear',
    title: 'The Bear',
    originalTitle: 'The Bear',
    director: 'Christopher Storer',
    directorRole: 'Creador y director',
    type: 'serie',
    category: 'Drama',
    tags: ['Drama', 'Comedia negra'],
    year: 2022,
    durationOrSeasons: '3 temporadas · 28 episodios',
    country: 'Estados Unidos',
    synopsis:
      'Carmen "Carmy" Berzatto, un joven chef procedente del mundo de la alta gastronomía, regresa a Chicago para hacerse cargo de la tienda familiar de sándwiches tras una trágica pérdida y transformar una cocina al borde del colapso.',
    curatorialNote:
      'Plano secuencia visceral, montaje rítmico y una exploración honesta del duelo, la vocación y el perfeccionismo.',
    mostWatchedRank: 3,
    posterImage: posterBearImg,
    posterTheme: {
      bgFrom: '#1C140D',
      bgTo: '#09090B',
      accent: '#F59E0B',
      motif: 'frame',
      editionLabel: 'FX Original',
    },
    platforms: [
      {
        platformId: 'disney',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K UHD · HDR10',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Compra digital por episodios o temporada completa',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'anatomia-de-una-caida',
    title: 'Anatomía de una caída',
    originalTitle: 'Anatomie d’une chute',
    director: 'Justine Triet',
    directorRole: 'Directora',
    type: 'pelicula',
    category: 'Thriller',
    tags: ['Thriller', 'Drama'],
    year: 2023,
    durationOrSeasons: '151 min',
    country: 'Francia',
    synopsis:
      'Sandra, una escritora alemana, vive con su marido Samuel y su hijo ciego de once años en un aislado chalet de los Alpes franceses. Cuando Samuel aparece muerto en la nieve al pie de la casa, comienza un proceso judicial que disecciona cada grieta de su matrimonio.',
    curatorialNote:
      'Drama judicial de precisión quirúrgica donde cada diálogo y cada silencio reconstruyen la ambigüedad de la verdad.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#1E293B',
      bgTo: '#09090B',
      accent: '#E2E8F0',
      motif: 'prism',
      editionLabel: 'Palma de Oro 2023',
    },
    platforms: [
      {
        platformId: 'filmin',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. (Francés/Inglés) · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,99 € · Compra 9,99 €',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'el-viaje-de-chihiro',
    title: 'El viaje de Chihiro',
    originalTitle: 'Sen to Chihiro no kamikakushi',
    director: 'Hayao Miyazaki',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Animación',
    tags: ['Animación', 'Clásicos'],
    year: 2001,
    durationOrSeasons: '125 min',
    country: 'Japón',
    synopsis:
      'Durante una mudanza, la pequeña Chihiro y sus padres quedan atrapados en un mundo habitado por dioses, espíritus y criaturas fantásticas. Para rescatar a su familia, deberá trabajar en una monumental casa de baños termales.',
    curatorialNote:
      'Obra cumbre de Studio Ghibli y del cine animado mundial, restaurada en alta definición con toda la riqueza pictórica de Miyazaki.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#3B0F19',
      bgTo: '#09090B',
      accent: '#FB7185',
      motif: 'arch',
      editionLabel: 'Studio Ghibli',
    },
    platforms: [
      {
        platformId: 'netflix',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. (Japonés) · Castellano',
      },
      {
        platformId: 'filmin',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,95 € en catálogo clásico',
        audioQuality: 'HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Compra digital 11,99 €',
        audioQuality: 'HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'el-padrino',
    title: 'El Padrino',
    originalTitle: 'The Godfather',
    director: 'Francis Ford Coppola',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Clásicos',
    tags: ['Clásicos', 'Drama'],
    year: 1972,
    durationOrSeasons: '175 min',
    country: 'Estados Unidos',
    synopsis:
      'Crónica monumental de la familia Corleone en el Nueva York de posguerra: cuando el patriarca Don Vito sobrevive a un atentado, su hijo menor Michael asume un legado que transforma para siempre su destino y el de todo el clan.',
    curatorialNote:
      'Restauración 4K supervisada por el propio Coppola junto a la fotografía inolvidable en claroscuro de Gordon Willis.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#1C1917',
      bgTo: '#09090B',
      accent: '#D4AF37',
      motif: 'frame',
      editionLabel: 'Restauración 4K',
    },
    platforms: [
      {
        platformId: 'skyshowtime',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K UHD · Dolby Vision',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'netflix',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K UHD · HDR',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 3,99 € · Compra 9,99 €',
        audioQuality: '4K Dolby Vision',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'succession',
    title: 'Succession',
    originalTitle: 'Succession',
    director: 'Jesse Armstrong',
    directorRole: 'Creador y showrunner',
    type: 'serie',
    category: 'Comedia negra',
    tags: ['Comedia negra', 'Drama'],
    year: 2018,
    durationOrSeasons: '4 temporadas · 39 episodios',
    country: 'Estados Unidos',
    synopsis:
      'Logan Roy, octogenario patriarca del conglomerado mediático Waystar Royco, pone a prueba la lealtad y ambición de sus cuatro hijos mientras la sucesión en la cumbre del poder desata traiciones continuas.',
    curatorialNote:
      'Guion mordaz de relojería shakesperiana con cámara en mano de 35 mm y una banda sonora icónica de Nicholas Britell.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#171717',
      bgTo: '#09090B',
      accent: '#F2B705',
      motif: 'spiral',
      editionLabel: 'HBO Serie Completa',
    },
    platforms: [
      {
        platformId: 'max',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'nosferatu',
    title: 'Nosferatu',
    originalTitle: 'Nosferatu',
    director: 'Robert Eggers',
    directorRole: 'Director',
    type: 'pelicula',
    category: 'Terror',
    tags: ['Terror', 'Histórico', 'Clásicos'],
    year: 2024,
    durationOrSeasons: '132 min',
    country: 'Estados Unidos / República Checa',
    synopsis:
      'Historia gótica de obsesión entre una joven atormentada en la Alemania del siglo XIX y el antiguo vampiro transilvano que la acecha, trayendo consigo un horror indecible a la ciudad portuaria de Wisborg.',
    curatorialNote:
      'Iluminación a la luz de las velas y atmósfera expresionista que dialoga directamente con los clásicos mudos de Murnau.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#111827',
      bgTo: '#09090B',
      accent: '#94A3B8',
      motif: 'eclipse',
      editionLabel: 'Cine Gótico',
    },
    platforms: [
      {
        platformId: 'skyshowtime',
        availabilityType: 'Incluida en suscripción',
        audioQuality: '4K UHD · HDR',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'prime',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 4,99 € · Compra 13,99 €',
        audioQuality: '4K UHD · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Alquiler 4,99 € · Compra 13,99 €',
        audioQuality: '4K Dolby Vision · Dolby Atmos',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
  {
    id: 'true-detective',
    title: 'True Detective (T1)',
    originalTitle: 'True Detective',
    director: 'Cary Joji Fukunaga',
    directorRole: 'Director (Temporada 1)',
    type: 'serie',
    category: 'Thriller',
    tags: ['Thriller', 'Drama', 'Terror'],
    year: 2014,
    durationOrSeasons: '4 temporadas · 32 episodios',
    country: 'Estados Unidos',
    synopsis:
      'En los pantanos de Luisiana, los detectives Rust Cohle y Martin Hart reconstruyen durante diecisiete años la investigación de un ritual criminal que marcó sus vidas y sus conciencias para siempre.',
    curatorialNote:
      'Célebre por su plano secuencia de seis minutos sin cortes y la densidad literaria del guion de Nic Pizzolatto.',
    mostWatchedRank: null,
    posterImage: null,
    posterTheme: {
      bgFrom: '#1C1917',
      bgTo: '#09090B',
      accent: '#EAB308',
      motif: 'spiral',
      editionLabel: 'Antología HBO',
    },
    platforms: [
      {
        platformId: 'max',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p · 5.1',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'movistar',
        availabilityType: 'Incluida en suscripción',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
      {
        platformId: 'appletv',
        availabilityType: 'Alquiler / Compra digital',
        extraCostNote: 'Compra digital de temporada completa 19,99 €',
        audioQuality: 'Full HD 1080p',
        languages: 'V.O.S.E. · Castellano',
      },
    ],
  },
];

export function getTitleById(id: string | null): CatalogTitle {
  if (!id) {
    return CATALOG_TITLES[0];
  }
  return CATALOG_TITLES.find((item) => item.id === id) ?? CATALOG_TITLES[0];
}
