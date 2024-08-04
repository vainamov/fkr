import * as RadixTooltip from '@radix-ui/react-tooltip';
import styles from './Tooltip.module.scss';
import {
  TooltipContentProps,
  TooltipRootProps,
  TooltipTriggerProps,
} from './types';

const Content = ({
  children,
  side = 'top',
  sideOffset = 2,
}: TooltipContentProps) => {
  return (
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        className={styles.base}
        side={side}
        sideOffset={sideOffset}
      >
        {children}
        <RadixTooltip.Arrow className={styles.arrow} height={6} />
      </RadixTooltip.Content>
    </RadixTooltip.Portal>
  );
};

const Root = ({ children, delayDuration }: TooltipRootProps) => {
  return (
    <RadixTooltip.Root delayDuration={delayDuration}>
      {children}
    </RadixTooltip.Root>
  );
};

const Trigger = ({ asChild, children }: TooltipTriggerProps) => {
  return (
    <RadixTooltip.Trigger asChild={asChild}>{children}</RadixTooltip.Trigger>
  );
};

export const Tooltip = Object.assign(Root, {
  Content,
  Trigger,
});
