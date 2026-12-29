import type { FilmographyColumn } from '../types';

/** The columns of the Projects section (newest work first in each). */
export const filmography: FilmographyColumn[] = [
  {
    title: 'FEATURE FILMS & TV',
    accentHeading: true,
    entries: [
      { name: 'Emila', tag: 'FEATURE', accentTag: true },
      { name: 'Abu Dhabi Police', tag: 'DOC' },
      { name: 'UAE History', tag: 'DOC' },
      { name: 'Rawabi School for Girls 2', tag: 'NETFLIX', accentTag: true },
      { name: 'Boomeh', tag: 'FEATURE' },
      { name: 'B3eed', tag: 'SHORT', accentTag: true },
      { name: 'Way Home', tag: 'FEATURE' },
      { name: 'Riyadh Rendezvous', tag: 'FILM' },
      { name: 'Kees Dam', tag: 'FEATURE' },
      { name: 'AMBUSH', tag: 'SHORT' },
      { name: 'S.A.S Who Dares to Win', tag: 'SERIES', accentTag: true },
      { name: 'Dubai Documentary', tag: 'DOC' },
    ],
  },
  {
    title: 'COMMERCIAL CAMPAIGNS',
    entries: [
      { name: 'Capital Bank', tag: 'TVC' },
      { name: 'Imvent Studios', tag: 'DIRECTOR', accentTag: true },
      { name: 'Dior', tag: 'GLOBAL', accentTag: true },
      { name: 'Louis Vuitton', tag: 'GLOBAL', accentTag: true },
      { name: 'De Beers', tag: 'LUXURY' },
      { name: 'Talabat', tag: 'TVC' },
      { name: 'Orange', tag: 'TVC' },
      { name: 'Zain', tag: 'TVC' },
      { name: 'Geely', tag: 'AUTO' },
      { name: 'Arab Bank', tag: 'FINANCE' },
      { name: 'Challenge 71', tag: 'DUBAI', accentTag: true },
    ],
  },
  {
    title: 'MUSIC VIDEOS',
    entries: [
      { name: 'FREEK x Etisalat', tag: 'MV', accentTag: true },
      { name: 'Rajieen', tag: 'MV', accentTag: true },
      { name: 'Balak', tag: 'MV' },
      { name: 'Asli Ana', tag: 'MV' },
      { name: 'Tal Abib', tag: 'MV' },
      { name: 'Ya Baghia', tag: 'MV' },
      { name: 'Kayan', tag: 'MV' },
    ],
  },
  {
    title: 'PODCASTS & SHOWS',
    entries: [
      { name: 'Mo Gawdat', tag: 'PODCAST', accentTag: true },
      { name: 'The Brand of You', tag: 'SHOW' },
      { name: 'AhmedMHM', tag: 'DOP' },
      { name: 'CEO Cast', tag: 'SHOW' },
      { name: 'Zero to N', tag: 'PODCAST' },
      { name: 'Resonate Wellbeing', tag: 'SHOW' },
      { name: 'ADCB', tag: 'PODCAST' },
      { name: 'The Voices', tag: 'SHOW' },
      { name: 'Gary Vee', tag: 'PODCAST', accentTag: true },
    ],
  },
];
