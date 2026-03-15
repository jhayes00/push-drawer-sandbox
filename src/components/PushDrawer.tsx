import { useRef, useState, useLayoutEffect } from "react";

import ChevronDoubleLeft from "@spectrum-icons/workflow/ChevronDoubleLeft";
import ChevronDoubleRight from "@spectrum-icons/workflow/ChevronDoubleRight";
import { Button } from 'react-aria-components';
import { useControllableState } from "../hooks/useControllableState";

export type PushDrawerSections = 'container' | 'handle' | 'button' | 'content';

export type PushDrawerProps = {
  /**
   * Side of the flex container the drawer should appear on.
   * @default 'right'
   */
  position?: 'left' | 'right';

  /**
   * Width of the drawer when collapsed (px).
   * @default 40
   */
  closedWidth?: number;

  /**
   * Width of the drawer when open (px or string). Sizes to children if unset.
   */
  openWidth?: number | string;

  /**
   * Optional icon displayed within the handle to provide context about the drawer's contents.
   */
  contextualIcon?: React.ReactNode;

  /**
   * Determines whether the drawer is open when first rendered.
   * @default false
   */
  isDefaultOpen?: boolean;

  /**
   * Optional control value for drawer's open state. This state can also be managed locally with the drawer's double chevron button.
   */
  isOpen?: boolean;
  
  /**
   * Optional control setter for drawer's open state. This state can also be managed locally with the drawer's double chevron button.
   */
  onIsOpenChange?: (open: boolean) => void;

  /**
   * CSS style overrides for each section of the drawer ('container' | 'handle' | 'button' | 'content').
   */
  styles?: { [key in PushDrawerSections]: React.CSSProperties };

  /**
   * Content rendered inside the drawer when expanded.
   */
  children: React.ReactNode;
};

/**
 * Collapsible container that expands from a thin visible strip and pushes adjacent page content as it opens.
 * 
 * Must be inside flex container along with main page content.
 *
 * @example
 * ```tsx
 * <PushDrawer
 *   position='right'
 *   contextualIcon={<DrawerContentIcon />}
 * >
 *   <DrawerContent />
 * </PushDrawer>
 * ```
 */
export const PushDrawer = ({
  position = 'left',
  openWidth,
  closedWidth = 40,
  isDefaultOpen = false,
  isOpen,
  onIsOpenChange,
  contextualIcon,
  styles,
  children,
}: PushDrawerProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [open, setOpen] = useControllableState({
    value: isOpen,
    defaultValue: isDefaultOpen,
    onChange: onIsOpenChange
  });

  useLayoutEffect(() => {
    if (contentRef.current) {
      setContentWidth(contentRef.current.scrollWidth);
    }
  }, [open, children]);

  const gapPlusScrollbarWidth = 32;
  const drawerWidth = open ? openWidth ?? contentWidth + closedWidth + gapPlusScrollbarWidth : closedWidth;

  return (
    <aside
      style={{
        display: 'flex',
        flexDirection: position === 'left' ? 'row' : 'row-reverse',
        justifyContent: position === 'left' ? 'right' : 'left',
        order: position === 'left' ? -1 : 1,
        width: drawerWidth,
        height: '100%',
        background: '#ffffff',
        transition: 'width 300ms ease',
        overflow: open ? 'auto' : 'hidden',
        gap: 16,
        ...styles?.container,
      }}
    >
      {open && (
        <div
          ref={contentRef}
          style={{
            whiteSpace: 'nowrap',
            ...styles?.content,
          }}
        >
          {children}
        </div>
      )}
      <div
        style={{
          width: closedWidth,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          height: '100%',
          gap: 16,
          ...styles?.handle,
        }}
      >
        <Button
          onClick={() => setOpen(!open)}
          style={{
            background: 'white',
            color: 'gray',
            border: 'none',
            marginTop: 16,
            ...styles?.button,
          }}
        >
          {(open && position === 'left') || (!open && position === 'right') ? (
            <ChevronDoubleLeft />
          ) : (
            <ChevronDoubleRight />
          )}
        </Button>
        {contextualIcon}
      </div>
    </aside>
  );
};