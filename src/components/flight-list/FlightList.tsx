import { FLIGHTS } from './flights.data.ts';
import { FlightCard } from '../flight-card/FlightCard.tsx';

export function FlightList() {
  return (
    <div className='w-sm m-7 space-y-4'>
      {FLIGHTS.map((flight) => (
        <FlightCard
          key={flight.airline}
          flight={flight}
        />
      ))}
    </div>
  );
}
