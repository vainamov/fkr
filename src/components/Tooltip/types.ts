import { TooltipContentProps as RadixToolipContentProps } from '@radix-ui/react-tooltip';
import { ReactNode } from 'react';

export type TooltipContentProps = {
  children: ReactNode;
  side?: RadixToolipContentProps['side'];
  sideOffset?: RadixToolipContentProps['sideOffset'];
};

export type TooltipRootProps = {
  children: ReactNode;
  delayDuration?: number;
};

export type TooltipTriggerProps = {
  asChild?: boolean;
  children: ReactNode;
};
