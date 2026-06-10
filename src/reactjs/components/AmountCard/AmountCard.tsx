import { ReactNode } from 'react';
import { drtClsx } from '../../utils/drtClsx';
import { DrtCard } from '../base';

export const AmountCard = ({
  className,
  children
}: {
  className?: string;
  children?: ReactNode;
}) => {
  return (
    <DrtCard
      cardSize="lg"
      variant="neutral-750"
      className={drtClsx(
        'liq-flex liq-flex-col liq-gap-4 liq-outline liq-outline-transparent',
        className
      )}
    >
      {children}
    </DrtCard>
  );
};
