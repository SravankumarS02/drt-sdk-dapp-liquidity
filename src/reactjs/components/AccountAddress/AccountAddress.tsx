import { drtClsx } from '../../utils/drtClsx';
import { TrimAddress } from '../TrimAddress';

export const AccountAddress = ({
  address,
  username,
  showTag = true,
  className = ''
}: {
  address: string;
  username?: string;
  showTag?: boolean;
  className?: string;
}) => {
  const heroTag = username ? `@${username.replace('.numbat', '')}` : undefined;

  return (
    <div
      className={drtClsx(
        'liq-flex liq-min-w-0 liq-flex-grow liq-overflow-hidden liq-leading-none liq-max-w-[10rem]',
        className
      )}
    >
      {heroTag && showTag ? (
        <div
          className="liq-truncate liq-text-left liq-text-neutral-100 uppercase"
          data-testid="drt-address"
        >
          {heroTag}
        </div>
      ) : (
        <TrimAddress address={address} data-testid="drt-address" />
      )}
    </div>
  );
};
