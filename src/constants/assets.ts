export const ASSETS = {
  heroBg: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/hero.jpg',
  zusha: 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets/zusha.png',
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
