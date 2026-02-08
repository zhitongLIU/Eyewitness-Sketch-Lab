
import { Difficulty, Suspect } from './types';

// Define glance durations for each difficulty level
export const GLANCE_TIMES: Record<Difficulty, number> = {
  [Difficulty.EASY]: 20,
  [Difficulty.MEDIUM]: 10,
  [Difficulty.HARD]: 6,
  [Difficulty.EXTREME]: 3
};

export interface DistortionFilter {
  id: string;
  label: string;
  class: string;
}

export const DISTORTION_FILTERS: DistortionFilter[] = [
  { id: 'sepia', label: 'Archive', class: 'sepia-effect' },
  { id: 'overexposed', label: 'Flash', class: 'overexposed-effect' },
  { id: 'dark', label: 'Night Vision', class: 'night-vision-effect' },
  { id: 'scratched', label: 'Negative', class: 'scratched-effect' },
  { id: 'burn', label: 'Burn', class: 'burn-effect' },
  { id: 'reflex', label: 'Reflection', class: 'reflection-effect' },
  { id: 'watermark', label: 'Watermark', class: 'watermark-effect' },
  { id: 'blur', label: 'Blur', class: 'blur-effect' },
  { id: 'mosaic', label: 'Mosaic', class: 'mosaic-effect' },
  { id: 'extreme-noise', label: 'Noise', class: 'noise-interference-effect' }
];

export interface ExtendedSuspect extends Suspect {
  officialUrl: string;
}

export const MOCK_SUSPECTS: ExtendedSuspect[] = [
  {
    id: "giovanni-vicente-mosquera-serrano",
    name: "GIOVANNI VICENTE MOSQUERA SERRANO",
    imageUrl: "https://www.fbi.gov/wanted/topten/giovanni-vicente-mosquera-serrano/@@images/image/large",
    description: "Male, Hispanic. Dark hair, brown eyes, athletic build. Wanted for a kidnapping conspiracy resulting in a tragic death.",
    crime: "Kidnapping Resulting in Death; Conspiracy to Commit Kidnapping",
    reward: "$100,000",
    source: "FBI Ten Most Wanted",
    officialUrl: "https://www.fbi.gov/wanted/topten/giovanni-vicente-mosquera-serrano"
  },
  {
    id: "hasan-izz-al-din",
    name: "HASAN IZZ-AL-DIN",
    imageUrl: "https://www.fbi.gov/wanted/wanted_terrorists/hasan-izz-al-din/@@images/image/large",
    description: "Male, Middle Eastern. Slim face, dark hair, typically seen with a neat beard. Wanted for aircraft piracy and murder.",
    crime: "Conspiracy to Commit Aircraft Piracy; Murder of a United States National",
    reward: "$5,000,000",
    source: "Most Wanted Terrorists",
    officialUrl: "https://www.fbi.gov/wanted/wanted_terrorists/hasan-izz-al-din"
  },
  {
    id: "saidul-hasan-chowdhury",
    name: "SAIDUL HASAN CHOWDHURY",
    imageUrl: "https://www.fbi.gov/wanted/cac/saidul-hasan-chowdhury/@@images/image/large",
    description: "Male, Asian. Dark hair, often seen with glasses. Deeply involved in crimes involving the exploitation of children.",
    crime: "Production of Child Exploitation Material",
    reward: "$20,000",
    source: "FBI Crimes Against Children",
    officialUrl: "https://www.fbi.gov/wanted/cac/saidul-hasan-chowdhury"
  }
];
