import { DropdownMenuContentProps as RadixDropdownMenuContentProps } from '@radix-ui/react-dropdown-menu';
import { ReactNode } from 'react';

export type DropdownContentProps = {
  align?: RadixDropdownMenuContentProps['align'];
  alignOffset?: RadixDropdownMenuContentProps['alignOffset'];
  children: ReactNode;
  sideOffset?: RadixDropdownMenuContentProps['sideOffset'];
};

export type DropdownItemProps = {
  children: ReactNode;
};

export type DropdownRootProps = {
  children: ReactNode;
  isActive: boolean;
  setActive: (value: boolean) => void;
};

export type DropdownTriggerProps = {
  asChild?: boolean;
  children: ReactNode;
};
