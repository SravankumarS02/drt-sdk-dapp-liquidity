import { TokenType } from '../../../../types/token';
import { drtClsx } from '../../../utils/drtClsx';

interface TokenSymbolProps {
  className?: string;
  token: TokenType;
  wrapperClassName?: string;
}

export const TokenSymbol = ({
  token,
  className = '',
  wrapperClassName = ''
}: TokenSymbolProps) => {
  if (!token) {
    return <>...</>;
  }

  const { symbol } = token;

  return (
    <div
      className={drtClsx(
        'liq-flex liq-items-center liq-gap-2',
        wrapperClassName
      )}
    >
      <span className={className}>{symbol}</span>
    </div>
  );
};
