interface Quest {
  label: string;
  value: string;
  emoji?: string;
}

interface PlayerMeta {
  class: string;
  title: string;
  yearsCoding: number;
  coffees: number;
}

export const currentQuests: Quest[] = [
  {
    label: "BUILDING",
    value:
      "Back from paternity leave, I'm leveling up World of Conquest with multiplayer conquest support.",
    emoji: "⚒️",
  },
  {
    label: "STUDYING",
    value:
      "Harness engineering: building the guardrails, checks and feedback loops that let me ship code with AI agents without reviewing every line myself.",
    emoji: "📖",
  },
  {
    label: "INTO",
    value:
      "A newfound passion for Magic: The Gathering Commander. Always up for a four-player pod.",
    emoji: "🃏",
  },
];

export const playerMeta: PlayerMeta = {
  class: "Full-Stack",
  title: "Lead Engineer",
  yearsCoding: 14,
  coffees: 90001,
};
