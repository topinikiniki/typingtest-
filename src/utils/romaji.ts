/**
 * Smart Romaji Matcher for Japanese Typing Games
 * Allows standard Hepburn romaji while seamlessly accepting common alternatives (si/shi, ti/chi, tu/tsu, etc.)
 */

export interface MatchResult {
  isMatch: boolean;
  updatedRomaji: string;
  nextIndex: number;
}

export function handleKeyPress(targetRomaji: string, currentIndex: number, inputChar: string): MatchResult {
  const char = inputChar.toLowerCase();
  const expectedChar = targetRomaji[currentIndex]?.toLowerCase();

  // 1. Direct exact match
  if (char === expectedChar) {
    return {
      isMatch: true,
      updatedRomaji: targetRomaji,
      nextIndex: currentIndex + 1,
    };
  }

  // 2. Check for flexible romaji substitutions at the current position
  const remaining = targetRomaji.slice(currentIndex);

  // Helper to swap prefix and check if input matches the first char of new prefix
  const trySubstitute = (oldPrefix: string, newPrefix: string): MatchResult | null => {
    if (remaining.toLowerCase().startsWith(oldPrefix)) {
      if (newPrefix[0]?.toLowerCase() === char) {
        const newRomaji = targetRomaji.slice(0, currentIndex) + newPrefix + targetRomaji.slice(currentIndex + oldPrefix.length);
        return {
          isMatch: true,
          updatedRomaji: newRomaji,
          nextIndex: currentIndex + 1,
        };
      }
    }
    return null;
  };

  // 'shi' <-> 'si'
  if (remaining.startsWith('shi') && char === 's') return trySubstitute('shi', 'si')!;
  if (remaining.startsWith('si') && char === 's') {
    // if target was si and they typed s, wait, exact match would handle s. But if target was si and they want shi?
    return trySubstitute('si', 'shi')!;
  }

  // 'chi' <-> 'ti'
  if (remaining.startsWith('chi') && char === 't') return trySubstitute('chi', 'ti')!;
  if (remaining.startsWith('ti') && char === 'c') return trySubstitute('ti', 'chi')!;

  // 'tsu' <-> 'tu'
  if (remaining.startsWith('tsu') && char === 't') return trySubstitute('tsu', 'tu')!;
  if (remaining.startsWith('tu') && char === 't') return trySubstitute('tu', 'tsu')!; // wait exact match handles t

  // 'fu' <-> 'hu'
  if (remaining.startsWith('fu') && char === 'h') return trySubstitute('fu', 'hu')!;
  if (remaining.startsWith('hu') && char === 'f') return trySubstitute('hu', 'fu')!;

  // 'ji' <-> 'zi'
  if (remaining.startsWith('ji') && char === 'z') return trySubstitute('ji', 'zi')!;
  if (remaining.startsWith('zi') && char === 'j') return trySubstitute('zi', 'ji')!;

  // 'sha' <-> 'sya'
  if (remaining.startsWith('sha') && char === 's') return trySubstitute('sha', 'sya')!;
  // 'shu' <-> 'syu'
  if (remaining.startsWith('shu') && char === 's') return trySubstitute('shu', 'syu')!;
  // 'sho' <-> 'syo'
  if (remaining.startsWith('sho') && char === 's') return trySubstitute('sho', 'syo')!;

  // 'cha' <-> 'tya' | 'cya'
  if (remaining.startsWith('cha') && char === 't') return trySubstitute('cha', 'tya')!;
  if (remaining.startsWith('cha') && char === 'c') return trySubstitute('cha', 'cya')!;

  // 'chu' <-> 'tyu' | 'cyu'
  if (remaining.startsWith('chu') && char === 't') return trySubstitute('chu', 'tyu')!;
  if (remaining.startsWith('chu') && char === 'c') return trySubstitute('chu', 'cyu')!;

  // 'cho' <-> 'tyo' | 'cyo'
  if (remaining.startsWith('cho') && char === 't') return trySubstitute('cho', 'tyo')!;
  if (remaining.startsWith('cho') && char === 'c') return trySubstitute('cho', 'cyo')!;

  // 'ja' <-> 'jya' | 'zya'
  if (remaining.startsWith('ja') && char === 'z') return trySubstitute('ja', 'zya')!;
  // 'ju' <-> 'jyu' | 'zyu'
  if (remaining.startsWith('ju') && char === 'z') return trySubstitute('ju', 'zyu')!;
  // 'jo' <-> 'jyo' | 'zyo'
  if (remaining.startsWith('jo') && char === 'z') return trySubstitute('jo', 'zyo')!;

  // 'ka' <-> 'ca', 'ku' <-> 'cu', 'ko' <-> 'co'
  if (remaining.startsWith('ka') && char === 'c') return trySubstitute('ka', 'ca')!;
  if (remaining.startsWith('ku') && char === 'c') return trySubstitute('ku', 'cu')!;
  if (remaining.startsWith('ko') && char === 'c') return trySubstitute('ko', 'co')!;

  // 'nn' <-> 'n' (when before a consonant other than n, y, or at end of string)
  if (remaining.startsWith('nn')) {
    const afterNn = remaining[2]?.toLowerCase();
    const isVowelOrY = afterNn && ['a', 'i', 'u', 'e', 'o', 'y', 'n'].includes(afterNn);
    if (!isVowelOrY && char === 'n') {
      // If target has 'nn' but player typed single 'n' followed by consonant, wait!
      // Actually if they type 'n', exact match already matches the first 'n' of 'nn'!
      // So when currentIndex is on the SECOND 'n' of 'nn', remaining starts with 'n'.
      // Let's check: if remaining starts with 'n' and next char is consonant (not vowel/y/n),
      // and user typed that consonant instead of second 'n', skip the second 'n'!
    }
  }

  // Handle second 'n' of 'nn' skip
  if (remaining.startsWith('n') && remaining.length > 1) {
    const nextChar = remaining[1]?.toLowerCase();
    const isVowelOrY = ['a', 'i', 'u', 'e', 'o', 'y', 'n'].includes(nextChar);
    if (!isVowelOrY && char === nextChar) {
      // Player skipped the second 'n' and typed the next consonant directly!
      // e.g. target "kannri" -> currentIndex on second 'n'. remaining is "nri". user typed 'r'.
      // We remove the redundant 'n' and match 'r'.
      const newRomaji = targetRomaji.slice(0, currentIndex) + targetRomaji.slice(currentIndex + 1);
      return {
        isMatch: true,
        updatedRomaji: newRomaji,
        nextIndex: currentIndex + 1,
      };
    }
  }

  return {
    isMatch: false,
    updatedRomaji: targetRomaji,
    nextIndex: currentIndex,
  };
}
