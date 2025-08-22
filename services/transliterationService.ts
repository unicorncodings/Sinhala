// This file implements a more robust, context-aware transliteration engine.

// Mappings for different character types
const consonants: Record<string, string> = {
    'n/g': 'ඟ', 'n/d': 'ඳ', 'n/j': 'ඤ', 'N/j': 'ඦ', 'gh': 'ඝ', 'dh': 'ධ', 'bh': 'භ', 'kh': 'ඛ', 'ph': 'ඵ', 'Th': 'ථ', 'ch': 'ච', 'Ch': 'ඡ', 'sh': 'ශ', 'Sh': 'ෂ', 'th': 'ත',
    'g': 'ග', 'j': 'ජ', 'k': 'ක', 'l': 'ල', 'm': 'ම', 'n': 'න', 'p': 'ප', 'r': 'ර', 's': 'ස', 't': 'ට', 'v': 'ව', 'w': 'ව', 'y': 'ය', 'h': 'හ', 'b': 'බ', 'c': 'ච', 'd': 'ද', 'f': 'ෆ',
    'Y': 'ය', 'T': 'ට', 'D': 'ඩ', 'N': 'ණ', 'L': 'ළ', 'S': 'ස', 'R': 'ර', 'B': 'බ', 'P': 'ප', 'K': 'ක', 'G': 'ග',
    'x': 'ක්ස්', 'sri': 'ශ්‍රී', 'Sri': 'ශ්‍රී'
};

const vowels: Record<string, string> = {
    'aa': 'ආ', 'a': 'අ', 'AE': 'ඈ', 'ae': 'ඇ', 'ii': 'ඊ', 'i': 'ඉ', 'uu': 'ඌ', 'u': 'උ', 'ee': 'ඒ', 'e': 'එ', 'oo': 'ඕ', 'o': 'ඔ', 'au': 'ඖ', 'A': 'ආ', 'I': 'ඊ', 'U': 'ඌ', 'E': 'ඒ', 'O': 'ඕ'
};

const vowelModifiers: Record<string, string> = {
    // 'yaa' is a common exception that users expect, so we handle it here.
    'yaa': 'යා', 
    'aa': 'ා', 'ae': 'ැ', 'ii': 'ී', 'i': 'ි', 'uu': 'ූ', 'u': 'ු', 'ee': 'ේ', 'e': 'ෙ', 'oo': 'ෝ', 'o': 'ො', 'au': 'ෞ', 'A': 'ා', 'AE': 'ෑ', 'I': 'ී', 'U': 'ූ', 'E': 'ේ', 'O': 'ෝ',
    'a': '' // Special case to remove the 'al' (virama) sign
};

// Sort maps by key length (descending) to match the longest possible key first.
const sortedConsonants = Object.entries(consonants).sort((a, b) => b[0].length - a[0].length);
const sortedVowels = Object.entries(vowels).sort((a, b) => b[0].length - a[0].length);
const sortedVowelModifiers = Object.entries(vowelModifiers).sort((a, b) => b[0].length - a[0].length);

/**
 * Transliterates English (Singlish) text to Sinhala script using a context-aware approach.
 * @param {string} text The input Singlish text.
 * @returns {string} The transliterated Sinhala text.
 */
export function transliterate(text: string): string {
    if (!text) return '';

    let result = '';
    let i = 0;
    let lastWasConsonant = false;

    while (i < text.length) {
        let matchFound = false;

        // Step 1: If the last character was a consonant, look for a vowel modifier.
        if (lastWasConsonant) {
            for (const [en, si] of sortedVowelModifiers) {
                if (text.substring(i).startsWith(en)) {
                    // Remove the 'al' sign (last character of the result) and add the Sinhala vowel modifier.
                    result = result.slice(0, -1) + si;
                    i += en.length;
                    lastWasConsonant = false;
                    matchFound = true;
                    break;
                }
            }
        }

        if (matchFound) continue;

        // Step 2: Look for a consonant.
        for (const [en, si] of sortedConsonants) {
            if (text.substring(i).startsWith(en)) {
                result += si + '්'; // Add the consonant with an 'al' sign.
                i += en.length;
                lastWasConsonant = true;
                matchFound = true;
                break;
            }
        }
        
        if (matchFound) continue;

        // Step 3: Look for a standalone vowel.
        for (const [en, si] of sortedVowels) {
            if (text.substring(i).startsWith(en)) {
                result += si;
                i += en.length;
                lastWasConsonant = false;
                matchFound = true;
                break;
            }
        }

        if (matchFound) continue;

        // Step 4: If no match was found, append the character as is.
        const char = text[i];
        result += char;
        // Reset state if the character is a space or punctuation.
        lastWasConsonant = false;
        i++;
    }

    return result;
}
