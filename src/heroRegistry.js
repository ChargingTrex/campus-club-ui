// Showcase-only manifest: which club slug (for useClubAccent) each hero
// pairs with, so the gallery can render all 26 without repeating this by
// hand in JSX. Not part of the library itself — consumers importing from
// src/lib don't need this file.

import { AnimalWelfareHero } from './lib/clubs/AnimalWelfareHero';
import { ArtHero } from './lib/clubs/ArtHero';
import { AstronomyHero } from './lib/clubs/AstronomyHero';
import { ChessHero } from './lib/clubs/ChessHero';
import { DanceHero } from './lib/clubs/DanceHero';
import { EntrepreneurshipHero } from './lib/clubs/EntrepreneurshipHero';
import { FashionHero } from './lib/clubs/FashionHero';
import { FilmSocietyHero } from './lib/clubs/FilmSocietyHero';
import { FossHero } from './lib/clubs/FossHero';
import { GamingHero } from './lib/clubs/GamingHero';
import { GardeningHero } from './lib/clubs/GardeningHero';
import { LiteraryHero } from './lib/clubs/LiteraryHero';
import { MartialArtsHero } from './lib/clubs/MartialArtsHero';
import { MusicHero } from './lib/clubs/MusicHero';
import { OratoryHero } from './lib/clubs/OratoryHero';
import { PhotographyHero } from './lib/clubs/PhotographyHero';
import { PugwashHero } from './lib/clubs/PugwashHero';
import { ScienceHero } from './lib/clubs/ScienceHero';
import { SportsHero } from './lib/clubs/SportsHero';
import { TheatreHero } from './lib/clubs/TheatreHero';
import { TuringitesHero } from './lib/clubs/TuringitesHero';
import { CulturalFestHero } from './lib/fests/CulturalFestHero';
import { GeneralFestHero } from './lib/fests/GeneralFestHero';
import { TechFestHero } from './lib/fests/TechFestHero';
import { LibraryHero } from './lib/LibraryHero';
import { ArchivesHero } from './lib/ArchivesHero';

export const CLUB_HEROES = [
  { slug: 'animal-welfare-society', name: 'Animal Welfare Society', Component: AnimalWelfareHero },
  { slug: 'art-club', name: 'Art Club', Component: ArtHero },
  { slug: 'astronomy-club', name: 'Astronomy Club', Component: AstronomyHero },
  { slug: 'chess-club', name: 'Chess Club', Component: ChessHero },
  { slug: 'dance-club', name: 'Dance Club', Component: DanceHero },
  { slug: 'entrepreneurship-club', name: 'Entrepreneurship Club', Component: EntrepreneurshipHero },
  { slug: 'fashion-club', name: 'Fashion Club', Component: FashionHero },
  { slug: 'film-society', name: 'Film Society', Component: FilmSocietyHero },
  { slug: 'foss-club', name: 'FOSS Club', Component: FossHero },
  { slug: 'gaming-club', name: 'Gaming Club', Component: GamingHero },
  { slug: 'gardening-club', name: 'Gardening Club', Component: GardeningHero },
  { slug: 'literary-club', name: 'Literary Club', Component: LiteraryHero },
  { slug: 'martial-arts-club', name: 'Martial Arts Club', Component: MartialArtsHero },
  { slug: 'music-club', name: 'Music Club', Component: MusicHero },
  { slug: 'oratory-club', name: 'Oratory Club', Component: OratoryHero },
  { slug: 'photography-club', name: 'Photography Club', Component: PhotographyHero },
  { slug: 'pugwash-society', name: 'Pugwash Society', Component: PugwashHero },
  { slug: 'science-society', name: 'Science Society', Component: ScienceHero },
  { slug: 'sports-society', name: 'Sports Society', Component: SportsHero },
  { slug: 'theatre-club', name: 'Theatre Club', Component: TheatreHero },
  { slug: 'turingites-computer-science-society', name: 'Turingites CS Society', Component: TuringitesHero },
];

export const FEST_HEROES = [
  { slug: 'cultural-fest', name: 'Cultural Fest', Component: CulturalFestHero },
  { slug: 'general-fest', name: 'General Fest', Component: GeneralFestHero },
  { slug: 'tech-fest', name: 'Tech Fest', Component: TechFestHero },
];

export const OTHER_HEROES = [
  { slug: 'library', name: 'Library', Component: LibraryHero },
  { slug: 'archives', name: 'Archives', Component: ArchivesHero },
];

export const ALL_HEROES = [...CLUB_HEROES, ...FEST_HEROES, ...OTHER_HEROES];
