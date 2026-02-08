
import { Suspect } from '../types';
import { logger } from '../utils/logger';

const BIOMETRIC_CACHE_KEY = 'forensic_biometric_cache_v1';

/**
 * Utility to strip HTML tags from API strings to ensure a clean forensic interface.
 */
function stripHtml(html: string): string {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || "";
}

/**
 * Persists a successfully fetched suspect to the local biometric archive.
 */
function cacheSuspectLocally(suspect: Suspect & { officialUrl: string }) {
  try {
    const rawCache = localStorage.getItem(BIOMETRIC_CACHE_KEY);
    const cache: Array<Suspect & { officialUrl: string }> = rawCache ? JSON.parse(rawCache) : [];
    
    // Check if suspect already exists in cache
    if (!cache.find(s => s.id === suspect.id)) {
      // Keep cache size reasonable (max 100 suspects)
      const updatedCache = [suspect, ...cache].slice(0, 100);
      localStorage.setItem(BIOMETRIC_CACHE_KEY, JSON.stringify(updatedCache));
      logger.log('SUSPECT_SERVICE', `Cached biometric data for target: ${suspect.id}`);
    }
  } catch (e) {
    logger.warn('SUSPECT_SERVICE', 'Failed to update biometric cache', e);
  }
}

/**
 * Retrieves the pool of cached suspects from local storage.
 */
export function getCachedSuspects(): Array<Suspect & { officialUrl: string }> {
  try {
    const rawCache = localStorage.getItem(BIOMETRIC_CACHE_KEY);
    return rawCache ? JSON.parse(rawCache) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Agent: Identifies a known fugitive directly from the Official FBI API.
 * Uses specific poster classifications for high-stakes or standard scenarios.
 */
export async function fetchRealtimeFBISuspect(): Promise<Suspect & { officialUrl: string }> {
  logger.log('SUSPECT_SERVICE', 'Connecting to FBI Wanted Directory via API...');

  try {
    // 1. Decide on classification: 40% chance for Top Ten, 60% for Default
    const isTopTen = Math.random() < 0.4;
    const classification = isTopTen ? 'ten' : 'default';
    
    // Fetch from the chosen classification
    const page = Math.floor(Math.random() * 10) + 1;
    const apiUrl = `https://api.fbi.gov/wanted/v1/list?poster_classification=${classification}&page=${page}`;
    
    logger.log('SUSPECT_SERVICE', `Querying classification: ${classification.toUpperCase()} (Page ${page})`);
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`FBI API Error: ${response.status}`);
    }

    const data = await response.json();
    const items = data.items || [];
    
    // 2. Filter for items that have usable biometric imagery
    let validSuspects = items.filter((item: any) => 
      item.images && item.images.length > 0 && 
      item.title
    );

    if (validSuspects.length === 0) {
      // Emergency fallback to generic feed if classification is empty
      const fallbackResponse = await fetch(`https://api.fbi.gov/wanted/v1/list?pageSize=20`);
      const fallbackData = await fallbackResponse.json();
      validSuspects = (fallbackData.items || []).filter((item: any) => item.images && item.images.length > 0);
    }

    if (validSuspects.length === 0) {
      throw new Error("No suspects with biometric imagery found.");
    }

    // 3. Pick a random suspect
    const item = validSuspects[Math.floor(Math.random() * validSuspects.length)];
    logger.log('SUSPECT_SERVICE', `Target Identified: ${item.title}`);

    // 4. Map FBI API fields to our Suspect type
    const traits = [];
    if (item.sex) traits.push(`Sex: ${item.sex}`);
    if (item.race_raw) traits.push(`Race: ${item.race_raw}`);
    if (item.hair_raw) traits.push(`Hair: ${item.hair_raw}`);
    if (item.eyes_raw) traits.push(`Eyes: ${item.eyes_raw}`);
    if (item.build) traits.push(`Build: ${item.build}`);
    if (item.weight) traits.push(`Weight: ${item.weight}`);
    if (item.height_min) {
      const feet = Math.floor(item.height_min / 12);
      const inches = item.height_min % 12;
      traits.push(`Height: ${feet}'${inches}"`);
    }

    const marks = item.scars_and_marks ? `Marks: ${item.scars_and_marks}` : '';
    const remarks = item.remarks ? stripHtml(item.remarks) : '';
    const physicalSummary = traits.join(', ');
    
    const fullDescription = [physicalSummary, marks, remarks].filter(Boolean).join('. ');
    const cleanDescription = fullDescription.length > 500 ? fullDescription.slice(0, 497) + '...' : fullDescription;

    const suspectProfile: Suspect & { officialUrl: string } = {
      id: item.uid || `fbi-${Date.now()}`,
      name: item.title.toUpperCase(),
      imageUrl: item.images[0].original || item.images[0].large || item.images[0].thumb,
      description: cleanDescription || "Physical details classified.",
      crime: stripHtml(item.description || item.caution || "Classified Offense"),
      reward: item.reward_text || "Refer to Official Poster",
      source: `FBI ${isTopTen ? 'TOP TEN' : 'WANTED'}`,
      officialUrl: item.url,
      groundingSources: [
        { title: "FBI Official Poster", uri: item.url },
        { title: "FBI Wanted API", uri: "https://www.fbi.gov/wanted/api" }
      ]
    };

    // CACHE IT: Store this successfully retrieved real-world data for future offline use
    cacheSuspectLocally(suspectProfile);

    return suspectProfile;
  } catch (e) {
    logger.error('SUSPECT_SERVICE', 'FBI API Fetch Failure', e);
    throw e;
  }
}
