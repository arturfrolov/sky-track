import type { IFlight } from '../../types/flight.types.ts';

export const FLIGHTS: IFlight[] = [
  {
    logo: '/logos/turkish.svg',
    airline: 'TK143',
    aircraftReg: 'TC-JFP',
    fromCity: 'Sofia',
    fromCode: 'SOF',
    toCity: 'Beijing',
    toCode: 'PEK',

  },
  {
    logo: '/logos/ryanair.svg',
    airline: 'RN1782',
    aircraftReg: 'D-AISP',
    fromCity: 'Dublin',
    fromCode: 'DUB',
    toCity: 'Larnaca',
    toCode: 'LCA',
  },
  {
    logo: '/logos/s7.svg',
    airline: 'S7124',
    aircraftReg: 'RA-73415',
    fromCity: 'Nice',
    fromCode: 'NCE',
    toCity: 'Tbilisi',
    toCode: 'TBS',
  },
  {
    logo: '/logos/swiss.svg',
    airline: 'LX318',
    aircraftReg: 'HB-JHK',
    fromCity: 'Porto',
    fromCode: 'OPO',
    toCity: 'Baku',
    toCode: 'GYD',
  },
  {
    logo: '/logos/lufthansa.svg',
    airline: 'LH401',
    aircraftReg: 'D-AIXD',
    fromCity: 'Burgas',
    fromCode: 'BOJ',
    toCity: 'Muscat',
    toCode: 'MCT',
  },
];
