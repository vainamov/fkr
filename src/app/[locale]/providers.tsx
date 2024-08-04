'use client';

import * as RadixTooltip from '@radix-ui/react-tooltip';
import { PropsWithChildren } from 'react';

export const Providers = ({ children }: PropsWithChildren) => {
  return <RadixTooltip.Provider>{children}</RadixTooltip.Provider>;
};
