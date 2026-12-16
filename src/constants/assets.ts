export const ASSETS = {
  heroBg: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/hero.jpg',
  zusha: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/zusha.png',
  // Animated Zusha GIFs (relative paths for compatibility with both local dev and GitHub Pages)
  zushaWelcomeGif: './assets/aistudio/animated_image-ezgif.com-remove-background_bd61bc32.gif',
  zushaPointingGif: './assets/aistudio/animated_image1-ezgif.com-remove-background_b5993cd7.gif',
  zushaWavingGif: './assets/aistudio/Gemini_Generated_Gif_1477fd1e.gif',
  zushaTrophyGif: './assets/aistudio/animated_image3-ezgif.com-remove-background_07806a55.gif',
  coin10: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/coin10.png',
  coin20: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/coin20.png',
  coin50: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/coin50.png',
  trophy1: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/trophy1.png',
  trophy2: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/trophy2.png',
  trophy3: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/trophy3.png',
  wallet: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/wallet.png',
  gift: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/gift.png',
} as const;

export type CoinDenomination = 10 | 20 | 50;

export function getCoinAsset(value: CoinDenomination): string {
  switch (value) {
    case 50:
      return ASSETS.coin50;
    case 20:
      return ASSETS.coin20;
    default:
      return ASSETS.coin10;
  }
}

export function getTrophyAsset(rank: number): string {
  if (rank === 1) return ASSETS.trophy1;
  if (rank === 2) return ASSETS.trophy2;
  return ASSETS.trophy3;
}
