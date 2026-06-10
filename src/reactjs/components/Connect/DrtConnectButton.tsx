import { drtClsx } from '../../utils/drtClsx';
import { DrtButton } from '../base/DrtButton';

interface ConnectButtonProps {
  drtAccountAddress?: string;
  icon?: string;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export const DrtConnectButton = ({
  drtAccountAddress,
  icon,
  disabled,
  className = '',
  onClick
}: ConnectButtonProps) => {
  if (drtAccountAddress) {
    return null;
  }

  return (
    <DrtButton
      data-testid="drt-network-connect-button"
      type="button"
      variant="neutral-850"
      className={drtClsx(
        'liq-w-full liq-py-3 hover:enabled:liq-bg-primary !liq-text-primary-200',
        className
      )}
      disabled={disabled}
      onClick={onClick}
    >
      <div className="liq-flex liq-justify-center liq-items-center liq-gap-2">
        <div>Connect </div>
        <img
          src={icon ?? ''}
          alt=""
          className="liq-h-[1.5rem] liq-w-[1.5rem] liq-rounded-lg"
        />
        <div>DharitrI</div>
      </div>
    </DrtButton>
  );
};
