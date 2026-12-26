import type { Category } from "./category";

export type Scent = "e-fresket" | "me-lule" | "e-embel" | "drurore";
export type Occasion = "dite" | "pune" | "mbremje" | "romantik";

export interface Choice {
  who?: Category;
  scent?: Scent;
  occasion?: Occasion;
}

export interface Candidate {
  category: Category | null;
  notes: string[];
  family: string;
  occasions: string[];
}

export const whoOptions: Array<{ value: Category; label: string }> = [
  { value: "women", label: "Për femër" },
  { value: "men", label: "Për mashkull" },
  { value: "uni", label: "Unisex" },
];

export const scentOptions: Array<{
  value: Scent;
  label: string;
  examples: string;
  notes: RegExp;
  family: RegExp;
}> = [
  {
    value: "e-fresket",
    label: "E freskët",
    examples: "Bergamot, limon, mendër",
    notes:
      /bergamot|^limon(?! i sheq)|mandarin|tangerin|^portokall|grejpfrut|mendër|detar|kripë|alga|ujore|mineral|neroli|mollë e gjelbër|^gjethe (fiku|manush)|çaj|^xhenxhefil|rozmarin|borzilok|dëllinj/,
    family: /agrum|ujor|fougère aromatik/,
  },
  {
    value: "me-lule",
    label: "Me lule",
    examples: "Jasemin, trëndafil, tuberozë",
    notes:
      /^lule|jasemin|^trëndafil|tuberoz|^zambak|gardenia|ylang|bozhure|iris|orkide|frezia|jargavan|^manushaqe$|heliotrop|osmanthus|barbaroz|ciklamen/,
    family: /floral|iris/,
  },
  {
    value: "e-embel",
    label: "E ëmbël",
    examples: "Vanilje, karamel, kokos",
    notes:
      /vanilj|karamel|pralin|tonka|mjaltë|kakao|çokollat|kokos|toffee|sheqer|^rum$|konjak|kafe|qumësht|bajame|gështenj|hurma|liker|jamball|panetone|gourmand|pjeshk|mjedër|luleshtrydh|qershi|vishnj|mango|dardhë/,
    family: /gourmand|vanilje/,
  },
  {
    value: "drurore",
    label: "Drurore dhe pikante",
    examples: "Sandal, oud, kanellë",
    notes:
      /^dru|kedër|sandal|vetiver|oud|paçuli|temjan|lëkurë|kamosh|duhan|^piper|kardamom|shafran|kanellë|erëza|arrëmyshk|myshk lisi|labdan|kashmeran|qimnon|mështekn|papirus|rrëshir|akigala/,
    family: /drur|pikant|lëkurë/,
  },
];

export const occasionOptions: Array<{
  value: Occasion;
  label: string;
  matches: string[];
}> = [
  { value: "dite", label: "Për çdo ditë", matches: ["Përditshëm", "Ditë"] },
  { value: "pune", label: "Për punë", matches: ["Zyrë"] },
  {
    value: "mbremje",
    label: "Për mbrëmje",
    matches: ["Mbrëmje", "Dalje në mbrëmje", "Festë"],
  },
  {
    value: "romantik",
    label: "Për takim romantik",
    matches: ["Takim romantik"],
  },
];

/** The perfume's own notes that belong to the chosen kind of scent. */
export function matchingNotes(notes: string[], scent?: Scent) {
  const option = scentOptions.find((item) => item.value === scent);
  return option
    ? notes.filter((note) => option.notes.test(note.toLowerCase()))
    : [];
}

/** Perfumes that fit every answer given, best fit first. */
export function findPerfumes<T extends Candidate>(items: T[], choice: Choice) {
  const scent = scentOptions.find((item) => item.value === choice.scent);
  const occasion = occasionOptions.find(
    (item) => item.value === choice.occasion,
  );

  return items
    .map((item) => {
      if (choice.who && item.category !== choice.who) {
        // Unisex perfumes suit everyone, but come after the exact match.
        if (item.category !== "uni") return null;
      }
      if (
        occasion &&
        !item.occasions.some((name) => occasion.matches.includes(name))
      ) {
        return null;
      }
      let score = choice.who && item.category !== choice.who ? -0.4 : 0;
      if (scent) {
        const matched = matchingNotes(item.notes, scent.value).length;
        const inFamily = scent.family.test(item.family.toLowerCase());
        if (matched < 2 && !(matched && inFamily)) return null;
        score += matched / item.notes.length + (inFamily ? 0.35 : 0);
      }
      return { item, score };
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}
