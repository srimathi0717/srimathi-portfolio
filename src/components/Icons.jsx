const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ size = 18, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight({ size }) {
  return (
    <Svg size={size}>
      <path d="M7 17 17 7M8 7h9v9" {...strokeProps} />
    </Svg>
  );
}

export function ArrowRight({ size }) {
  return (
    <Svg size={size}>
      <path d="M4 12h16M14 6l6 6-6 6" {...strokeProps} />
    </Svg>
  );
}

export function ArrowUp({ size }) {
  return (
    <Svg size={size}>
      <path d="M12 19V5M6 11l6-6 6 6" {...strokeProps} />
    </Svg>
  );
}

export function Sun({ size }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="3.6" {...strokeProps} />
      <path
        d="M12 2.5v2M12 19.5v2M4.5 4.5 6 6M18 18l1.5 1.5M2.5 12h2M19.5 12h2M4.5 19.5 6 18M18 6l1.5-1.5"
        {...strokeProps}
      />
    </Svg>
  );
}

export function Moon({ size }) {
  return (
    <Svg size={size}>
      <path
        d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z"
        {...strokeProps}
      />
    </Svg>
  );
}

export function Menu({ size }) {
  return (
    <Svg size={size}>
      <path d="M4 7h16M4 12h16M4 17h16" {...strokeProps} />
    </Svg>
  );
}

export function Close({ size }) {
  return (
    <Svg size={size}>
      <path d="m6 6 12 12M18 6 6 18" {...strokeProps} />
    </Svg>
  );
}

export function Mail({ size }) {
  return (
    <Svg size={size}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" {...strokeProps} />
      <path d="m4 7 8 6 8-6" {...strokeProps} />
    </Svg>
  );
}

export function Phone({ size }) {
  return (
    <Svg size={size}>
      <path
        d="M7.6 3.8h-.9A2.7 2.7 0 0 0 4 6.5c0 8.1 5.4 13.5 13.5 13.5a2.7 2.7 0 0 0 2.7-2.7v-.9a1.7 1.7 0 0 0-1.3-1.7l-2.4-.5a1.7 1.7 0 0 0-1.8.8l-.9 1.3a13.6 13.6 0 0 1-5.7-5.7l1.3-.9a1.7 1.7 0 0 0 .8-1.8l-.5-2.4a1.7 1.7 0 0 0-1.7-1.3Z"
        {...strokeProps}
      />
    </Svg>
  );
}

export function LinkedIn({ size }) {
  return (
    <Svg size={size}>
      <path
        fill="currentColor"
        d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92A1.96 1.96 0 0 0 5.25 3ZM20.44 13.6c0-3.08-1.64-4.52-3.83-4.52-1.77 0-2.56.97-3 1.65V8.5H10.2V20h3.4v-6.42c0-1.7.32-3.34 2.42-3.34 2.07 0 2.1 1.94 2.1 3.45V20h3.32v-6.4Z"
      />
    </Svg>
  );
}

export function GitHub({ size }) {
  return (
    <Svg size={size}>
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
      />
    </Svg>
  );
}

export function Stack({ size }) {
  return (
    <Svg size={size}>
      <path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z" {...strokeProps} />
      <path d="m3 12 9 4.8 9-4.8M3 16.5l9 4.8 9-4.8" {...strokeProps} />
    </Svg>
  );
}

export function Neural({ size }) {
  return (
    <Svg size={size}>
      <circle cx="5" cy="6" r="1.7" {...strokeProps} />
      <circle cx="5" cy="18" r="1.7" {...strokeProps} />
      <circle cx="12" cy="12" r="1.9" {...strokeProps} />
      <circle cx="19" cy="7" r="1.7" {...strokeProps} />
      <circle cx="19" cy="17" r="1.7" {...strokeProps} />
      <path d="m6.4 6.8 4 3.7M6.4 17.2l4-3.7M13.7 11.2l3.8-3M13.7 12.8l3.8 3" {...strokeProps} />
    </Svg>
  );
}

export function Analytics({ size }) {
  return (
    <Svg size={size}>
      <path d="M4 19V5M4 19h16" {...strokeProps} />
      <path d="M8 15v-3M12 15V8M16 15v-5" {...strokeProps} />
      <path d="m7 9 5-3 5 2" {...strokeProps} />
    </Svg>
  );
}

export function ServiceIcon({ name, size = 24 }) {
  if (name === "stack") return <Stack size={size} />;
  if (name === "neural") return <Neural size={size} />;
  return <Analytics size={size} />;
}

export function Rocket({ size }) {
  return (
    <Svg size={size}>
      <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" {...strokeProps} />
      <path d="M14 4c3-2 6-2 6-2s0 3-2 6l-6 6-4-4 6-6Z" {...strokeProps} />
      <circle cx="15.5" cy="8.5" r="1.4" {...strokeProps} />
      <path d="m9 13-4 1 1-4" {...strokeProps} />
    </Svg>
  );
}

export function Award({ size }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="9" r="5" {...strokeProps} />
      <path d="m8.4 13.4-1.4 6.1 5-2.6 5 2.6-1.4-6.1" {...strokeProps} />
      <path d="m12 6.8.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3.9-1.8Z" {...strokeProps} />
    </Svg>
  );
}

export function AchievementIcon({ name, size = 24 }) {
  if (name === "projects") return <Rocket size={size} />;
  if (name === "skill") return <Neural size={size} />;
  return <Award size={size} />;
}

export function ContactIcon({ name, size = 20 }) {
  if (name === "email") return <Mail size={size} />;
  if (name === "linkedin") return <LinkedIn size={size} />;
  if (name === "github") return <GitHub size={size} />;
  return <Phone size={size} />;
}
