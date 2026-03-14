import './App.css'
import { useLayoutEffect, useRef, useState } from 'react';

import { Provider, defaultTheme } from '@adobe/react-spectrum'
import ChevronDoubleLeft from '@spectrum-icons/workflow/ChevronDoubleLeft';
import ChevronDoubleRight from '@spectrum-icons/workflow/ChevronDoubleRight';
import { Button } from 'react-aria-components';

export type PushDrawerSections = 'container' | 'handle' | 'button' | 'content';

export type PushDrawerProps = {
  position?: 'left' | 'right';
  closedWidth?: number | string;
  openWidth?: number | string;
  contextualIcon?: React.ReactNode;
  isDefaultOpen?: boolean;
  styles?: { [key in PushDrawerSections]: React.CSSProperties };
  children: React.ReactNode;
};

export const PushDrawer = ({
  position = 'left',
  openWidth,
  closedWidth = 40,
  isDefaultOpen = false,
  contextualIcon,
  styles,
  children,
}: PushDrawerProps) => {
  const [open, setOpen] = useState(isDefaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);

  useLayoutEffect(() => {
    if (contentRef.current) {
      setContentWidth(contentRef.current.scrollWidth);
    }
  }, [open, children]);

  const drawerWidth = open ? openWidth ?? contentWidth + 40 + 32 : closedWidth;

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
          justifyContent: 'start',
          borderBottom: '1px solid #eee',
          height: '100%',
          gap: 16,
          ...styles?.handle,
        }}
      >
        <Button onClick={() => setOpen(!open)} style={styles?.button}>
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

function App() {
  return (
    <Provider theme={defaultTheme}>
      <div style={{ display: 'flex', height: '100vh' }}>
        <PushDrawer contextualIcon={<div>omg</div>}>
          <h1>hey buddynnlsdKNFL;KSDnflksndflksdnFLDsnfljsfnDS</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
        </PushDrawer>
        <main style={{ flex: 1 }}>
          <h1>Main Content</h1>
          <p>Content</p>
        </main>
      </div>
    </Provider>
  )
}

export default App
