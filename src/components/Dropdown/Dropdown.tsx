import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import styles from './Dropdown.module.scss';
import {
  DropdownContentProps,
  DropdownItemProps,
  DropdownRootProps,
  DropdownTriggerProps,
} from './types';

const Content = ({
  align,
  alignOffset,
  children,
  sideOffset = 4,
}: DropdownContentProps) => {
  return (
    <RadixDropdownMenu.Portal>
      <RadixDropdownMenu.Content
        align={align}
        alignOffset={alignOffset}
        className={styles.content}
        sideOffset={sideOffset}
      >
        {children}
      </RadixDropdownMenu.Content>
    </RadixDropdownMenu.Portal>
  );
};

const Item = ({ children }: DropdownItemProps) => {
  return (
    <RadixDropdownMenu.Item className={styles.item}>
      {children}
    </RadixDropdownMenu.Item>
  );
};

const Root = ({ children, isActive, setActive }: DropdownRootProps) => {
  return (
    <RadixDropdownMenu.Root
      modal={false}
      onOpenChange={setActive}
      open={isActive}
    >
      {children}
    </RadixDropdownMenu.Root>
  );
};

const Separator = () => {
  return <RadixDropdownMenu.Separator className={styles.seperator} />;
};

const Trigger = ({ asChild, children }: DropdownTriggerProps) => {
  return (
    <RadixDropdownMenu.Trigger asChild={asChild}>
      {children}
    </RadixDropdownMenu.Trigger>
  );
};

export const Dropdown = Object.assign(Root, {
  Content,
  Item,
  Separator,
  Trigger,
});
