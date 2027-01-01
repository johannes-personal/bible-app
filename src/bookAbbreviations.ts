// Short book names for tight spaces, such as the header on a phone.

/** Usual English abbreviations of the longer book names, by USFM code. */
const ENGLISH_ABBREVIATIONS: Record<string, string> = {
  GEN: 'Gen', EXO: 'Exod', LEV: 'Lev', NUM: 'Num', DEU: 'Deut', JOS: 'Josh', JDG: 'Judg',
  '1SA': '1 Sam', '2SA': '2 Sam', '1KI': '1 Kgs', '2KI': '2 Kgs', '1CH': '1 Chr', '2CH': '2 Chr',
  NEH: 'Neh', EST: 'Esth', PSA: 'Ps', PRO: 'Prov', ECC: 'Eccl', SNG: 'Song', ISA: 'Isa', JER: 'Jer',
  LAM: 'Lam', EZK: 'Ezek', DAN: 'Dan', HOS: 'Hos', OBA: 'Obad', MIC: 'Mic', NAM: 'Nah', HAB: 'Hab',
  ZEP: 'Zeph', HAG: 'Hag', ZEC: 'Zech', MAL: 'Mal', MAT: 'Matt', MRK: 'Mark', ACT: 'Acts', ROM: 'Rom',
  '1CO': '1 Cor', '2CO': '2 Cor', GAL: 'Gal', EPH: 'Eph', PHP: 'Phil', COL: 'Col', '1TH': '1 Thess',
  '2TH': '2 Thess', '1TI': '1 Tim', '2TI': '2 Tim', PHM: 'Phlm', HEB: 'Heb', JAS: 'Jas', '1PE': '1 Pet',
  '2PE': '2 Pet', REV: 'Rev',
}

/** A book's abbreviation, for English translations only; otherwise null. */
export function bookAbbreviation(bookId: string, english: boolean): string | null {
  return english ? (ENGLISH_ABBREVIATIONS[bookId] ?? null) : null
}
