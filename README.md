# @dharitricore/sdk-dapp-liquidity

## Overview

A complete toolkit for bridging assets between DharitrI, Ethereum, and BNB Chain.

## Installation

```bash
npm install @dharitricore/drt-sdk-dapp-liquidity
```

## Commands

### Install dependencies

```bash
yarn
```

### Start

```bash
yarn start
```

### Build

```bash
yarn build
```

### Build and watch

```bash
yarn build:watch
```

### Test

```bash
yarn test
```

### Lint

```bash
yarn lint
```

### Release (publish)

```bash
yarn publish-package
```

### Release next version (publish)

```bash
yarn publish-package-next
```

## Usage

```css
@import 'node_modules/@dharitricore/sdk-dapp-liquidity/style.css';
```

```tsx
import { init, Web3AppProvider, AppKitNetwork, BridgeForm, TransactionToastContainer } from '@dharitricore/sdk-dapp-liquidity';

const metadata = {
  name: 'AppName',
  description: 'AppName Example',
  url: 'https://example.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932']
};
const projectId = "@reown project id";
const provider = init({
  /**
   * @reown AppKit options
   */
  appKitOptions: {
    allowUnsupportedChain: true,
    projectId,
    metadata,
    connectorImages: {
      injected: 'https://avatars.githubusercontent.com/u/179229932',
      walletConnect: 'https://avatars.githubusercontent.com/u/37784886?s=200&v=4',
      "io.metamask": 'https://avatars.githubusercontent.com/u/11744586?s=200&v=4',
      "com.trustwallet.app": 'https://avatars.githubusercontent.com/u/32179889?s=200&v=4',
    },
    themeMode: "dark",
    themeVariables: {
      "--w3m-font-family": "Roobert,system-ui,sans-serif",
    },
    features: {
      email: false,
      socials: false,
    }
  },
  /**
   * WagmiAdapter config
   */
  adapterConfig: {
    ssr: true,
  },
  /**
   * Accepted chain IDs. The chains with ids [31, 44, 54] will be ignored as these are mapped to the drt networks as [1, D, T]
   */
  acceptedChainIDs: ["97", "4002"],
  /**
   * Accepted connectors IDs
   */
  acceptedConnectorsIDs: [
    'io.metamask',
    'com.trustwallet.app',
    'walletconnect'
  ],
  /**
   * Liquidity API URL
   */
  apiURL: "https://devnet-tools.dharitri.org/liquidity-sdk",
  /**
   * Bridge URL. This is used to redirect the user to the bridge status page for tracking transactions (history). Will be removed in the next major release.
   */
  bridgeURL: "https://devnet-bridge.dharitri.org",
  /**
   * DharitrI API URL
   */
  drtApiURL: "https://devnet-api.dharitri.org",
  /**
   * DharitrI Explorer URL
   */
  drtExplorerAddress: "https://devnet-explorer.dharitri.org",
  /**
   * DharitrI Chain ID
   * Possible options 31 | 44 | 54 which are mapped to 1 | D | T
   */
  drtChainId: "44",
});

const App = () => {
  const [showHistory, setShowHistory] = useState(false);
  
  const drtAccount = useGetAccount();
  const evmAccount = useAccount();
  const nativeAuthToken = useGetNativeAuthToken();

  const onConnectToDrt = async () => {
    // Login to DharitrI
  }
    
  const onDisconnectFromDrt = async () => {
    // Logout from DharitrI
  }
  
  const onHistoryClose = () => {
    setShowHistory(false);
  }
  
  return (
    // Wrap your app with Web3AppProvider to enable multi-chain connections
    <Web3AppProvider appKit={provider.appKit} config={provider.config} options={provider.options} nativeAuthToken={nativeAuthToken}>
      <BridgeForm
        drtChainId={"44"}
        drtAddress={drtAccount?.address}
        username={drtAccount?.username}
        callbackRoute={"/deposit"}
        showHistory={showHistory}
        onSuccessfullySentTransaction={(txHashes) => {
          // DO SOMETHING
        }}
        onFailedSentTransaction={() => {
          // DO SOMETHING
        }}
        onHistoryClose={onHistoryClose}
        onDrtConnect={onConnectToDrt}
        onDrtDisconnect={onDisconnectFromDrt}
      />
      <TransactionToastContainer theme="colored" />
    </Web3AppProvider>
  )
}
```

## Disclaimer

1. This package is in active development and is subject to change. We recommend to check the latest version and update your code accordingly.
2. This package is not fully supported on the Next.js framework. We are working on a solution to make it compatible with Next.js.