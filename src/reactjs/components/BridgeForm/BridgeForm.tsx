import { useState } from 'react';
import { Deposit } from './Deposit';
import { Transfer } from './Transfer';
import { useWeb3App } from '../../context/useWeb3App';

interface BridgeFormProps {
  drtChainId: string;
  drtAddress?: string;
  username?: string;
  callbackRoute?: string;
  firstTokenIdentifier?: string;
  secondTokenIdentifier?: string;
  firstTokenAmount?: string;
  secondTokenAmount?: string;
  refetchTrigger?: number;
  showHistory?: boolean;
  forcedDestinationTokenSymbol?: string;
  onSuccessfullySentTransaction?: (txHashes?: string[]) => void;
  onFailedSentTransaction?: (message?: string) => void;
  onSuccessfullySentDrtTransaction?: (txHashes?: string[]) => void;
  onFailedSentDrtTransaction?: (message?: string) => void;
  onHistoryClose?: () => void;
  onDrtConnect: () => void;
  onDrtDisconnect?: () => void;
  /**
   * Called after the SDK updates the URL with token query params.
   * The SDK always calls `history.replaceState` first, so the URL is already
   * updated client-side. This callback is purely informational — pass a
   * soft client-side router (e.g. Next.js `router.replace`) so your framework
   * stays in sync. Do NOT use `window.location.assign` or any hard navigation:
   * that will cause an infinite reload loop when an injected EVM provider
   * (MetaMask, etc.) auto-connects on mount.
   */
  onNavigate?: (url: string, options?: object) => void;
}

export const BridgeForm = ({
  drtChainId,
  drtAddress,
  username,
  callbackRoute = '/',
  firstTokenIdentifier,
  secondTokenIdentifier,
  firstTokenAmount,
  secondTokenAmount,
  refetchTrigger,
  showHistory,
  forcedDestinationTokenSymbol,
  onSuccessfullySentTransaction,
  onSuccessfullySentDrtTransaction,
  onFailedSentDrtTransaction,
  onFailedSentTransaction,
  onDrtConnect,
  onDrtDisconnect,
  onHistoryClose,
  onNavigate
}: BridgeFormProps) => {
  const { bridgeOnly } = useWeb3App();
  const [direction, setDirection] = useState<'deposit' | 'withdraw'>(
    bridgeOnly === false ? 'deposit' : 'deposit'
  );

  const handleChangeDirection = () => {
    // Prevent direction change when bridgeOnly is false
    if (bridgeOnly === false) {
      return;
    }

    setDirection((prevState) => {
      return prevState === 'deposit' ? 'withdraw' : 'deposit';
    });
  };

  return direction === 'deposit' ? (
    <Deposit
      drtChainId={drtChainId}
      drtAddress={drtAddress}
      username={username}
      callbackRoute={callbackRoute}
      firstTokenIdentifier={firstTokenIdentifier}
      secondTokenIdentifier={secondTokenIdentifier}
      firstTokenAmount={firstTokenAmount}
      secondTokenAmount={secondTokenAmount}
      refetchTrigger={refetchTrigger}
      showHistory={showHistory}
      forcedDestinationTokenSymbol={forcedDestinationTokenSymbol}
      direction={direction}
      onChangeDirection={handleChangeDirection}
      onSuccessfullySentTransaction={onSuccessfullySentTransaction}
      onFailedSentTransaction={onFailedSentTransaction}
      onHistoryClose={onHistoryClose}
      onDrtConnect={onDrtConnect}
      onDrtDisconnect={onDrtDisconnect}
      onNavigate={onNavigate}
    />
  ) : (
    <Transfer
      drtChainId={drtChainId}
      drtAddress={drtAddress}
      username={username}
      callbackRoute={callbackRoute}
      firstTokenIdentifier={firstTokenIdentifier}
      secondTokenIdentifier={secondTokenIdentifier}
      firstTokenAmount={firstTokenAmount}
      secondTokenAmount={secondTokenAmount}
      refetchTrigger={refetchTrigger}
      showHistory={showHistory}
      forcedDestinationTokenSymbol={forcedDestinationTokenSymbol}
      direction={direction}
      onChangeDirection={handleChangeDirection}
      onSuccessfullySentTransaction={onSuccessfullySentDrtTransaction}
      onFailedSentTransaction={onFailedSentDrtTransaction}
      onHistoryClose={onHistoryClose}
      onDrtConnect={onDrtConnect}
      onDrtDisconnect={onDrtDisconnect}
      onNavigate={onNavigate}
    />
  );
};
