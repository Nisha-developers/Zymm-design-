export const TRANSPARENCY_METRICS = [
  {
    id: 'backing-ratio',
    label: 'Protocol Backing Ratio',
    value: '101.03%',
    tooltip:
      'Total value of backing assets and collateral relative to circulating USDe supply.',
  },
  {
    id: 'peg-deviation',
    label: 'Time below $0.997',
    value: '<0.2%',
    tooltip:
      'Historical percentage of time USDe traded below $0.997 across tracked venues.',
  },
  {
    id: 'mint-redeem',
    label: '24/7 Mint/Redeem Availability',
    value: '100%',
    tooltip:
      'Continuous mint and redeem uptime across supported protocol infrastructure.',
  },
];

export const TRANSPARENCY_CARDS = [
  {
    id: 'backing-assets',
    artwork: 'gauge',
    title: 'Real-Time Backing Assets',
    description:
      'View information in real-time about the backing assets of USDe.',
    href: '#backing-assets',
  },
  {
    id: 'soc2-audit',
    artwork: 'audit',
    title: 'SOC 2 Type II Audit',
    description:
      "An independent audit of Ethena's operational security controls, with zero exceptions noted.",
    href: '#soc2-audit',
  },
  {
    id: 'proof-of-reserves',
    artwork: 'cubes',
    title: 'Proof of Reserves & Attestations',
    description:
      'Independent verification of the allocation and value of backing assets held with custodians.',
    href: '#proof-of-reserves',
  },
];