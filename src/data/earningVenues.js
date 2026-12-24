export const EARNING_TABS = [
  { id: 'exchanges', label: 'Exchanges' },
  { id: 'defi', label: 'DeFi' },
  { id: 'institutional', label: 'Institutional' },
];

export const EARNING_VENUES = {
  exchanges: [
    {
      id: 'binance',
      name: 'BINANCE',
      brandMark: 'binance',
      description:
        "Binance is the world's largest cryptocurrency exchange by trading volume, providing spot, derivatives, and a wide range of digital asset services to users across global markets.",
      tvl: '$255M',
      ctaLabel: 'Explore on Binance',
      href: '#binance',
      showcaseTone: 'gold',
    },
    {
      id: 'bybit',
      name: 'BYBIT',
      brandMark: 'bybit',
      description:
        'Bybit is one of the largest crypto derivatives exchanges globally, offering deep liquidity across perpetuals, spot, and options markets for both retail and institutional traders.',
      tvl: '$850M',
      ctaLabel: 'Explore on Bybit',
      href: '#bybit',
      showcaseTone: 'slate',
    },
    {
      id: 'okx',
      name: 'OKX',
      brandMark: 'okx',
      description:
        'OKX delivers spot, margin, and derivatives liquidity alongside Web3 wallet infrastructure for global active traders.',
      tvl: '$610M',
      ctaLabel: 'Explore on OKX',
      href: '#okx',
      showcaseTone: 'blue',
    },
  ],
  defi: [
    {
      id: 'pendle',
      name: 'PENDLE',
      brandMark: 'binance',
      description:
        'Tokenized yield markets enabling fixed and variable exposure to sUSDe rewards across major liquidity pools.',
      tvl: '$1.4B',
      ctaLabel: 'Explore on Pendle',
      href: '#pendle',
      showcaseTone: 'blue',
    },
    {
      id: 'aave',
      name: 'AAVE',
      brandMark: 'bybit',
      description:
        'Supply USDe and sUSDe as collateral or borrow against deep onchain liquidity markets.',
      tvl: '$940M',
      ctaLabel: 'Explore on Aave',
      href: '#aave',
      showcaseTone: 'slate',
    },
  ],
  institutional: [
    {
      id: 'copper',
      name: 'COPPER',
      brandMark: 'bybit',
      description:
        'Off-exchange settlement and segregated custody for institutions allocating to USDe.',
      tvl: '$420M',
      ctaLabel: 'Explore on Copper',
      href: '#copper',
      showcaseTone: 'gold',
    },
    {
      id: 'ceffu',
      name: 'CEFFU',
      brandMark: 'binance',
      description:
        'Institutional custody and mirror-account workflows built for capital efficiency.',
      tvl: '$310M',
      ctaLabel: 'Explore on Ceffu',
      href: '#ceffu',
      showcaseTone: 'slate',
    },
  ],
};