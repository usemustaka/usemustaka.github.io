import 'react';

// CSS custom properties (style={{ '--x': '13%' }}) feed the design system's variables.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
