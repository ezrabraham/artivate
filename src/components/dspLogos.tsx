type LogoProps = {
  className?: string;
  title: string;
};

function SvgBase({
  className,
  title,
  children,
  viewBox,
}: LogoProps & { children: React.ReactNode; viewBox: string }) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {children}
    </svg>
  );
}

export function SpotifyLogo({ className, title = "Spotify" }: Partial<LogoProps>) {
  return (
    <SvgBase className={className} title={title} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12C24 5.373 18.627 0 12 0Zm5.51 17.31a.75.75 0 0 1-1.033.248c-2.83-1.73-6.395-2.123-10.596-1.166a.75.75 0 1 1-.333-1.463c4.58-1.044 8.5-.594 11.716 1.37a.75.75 0 0 1 .246 1.01Zm1.476-3.286a.938.938 0 0 1-1.29.309c-3.24-1.995-8.178-2.573-12.005-1.411a.938.938 0 1 1-.545-1.795c4.374-1.327 9.795-.685 13.52 1.608a.938.938 0 0 1 .32 1.29Zm.126-3.422C15.3 8.32 8.97 8.11 5.33 9.22a1.125 1.125 0 0 1-.654-2.154c4.184-1.271 11.135-1.026 15.55 1.58a1.125 1.125 0 0 1-1.114 1.956Z"
      />
    </SvgBase>
  );
}

export function AppleMusicLogo({ className, title = "Apple Music" }: Partial<LogoProps>) {
  // Minimal Apple Music mark (note icon) to avoid using the Apple logo directly.
  return (
    <SvgBase className={className} title={title} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M18.5 2.2a1 1 0 0 1 .8 1v12.1c0 2.5-2 4.5-4.5 4.5-2.2 0-4-1.6-4-3.6 0-2 1.8-3.6 4-3.6.9 0 1.7.2 2.4.6V6.1l-8.2 1.7v9.7c0 2.5-2 4.5-4.5 4.5-2.2 0-4-1.6-4-3.6s1.8-3.6 4-3.6c.9 0 1.7.2 2.4.6V4.9a1 1 0 0 1 .8-1l10.2-2.1Z"
      />
    </SvgBase>
  );
}

export function YouTubeMusicLogo({ className, title = "YouTube Music" }: Partial<LogoProps>) {
  return (
    <SvgBase className={className} title={title} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6Zm-1.2 3.2v7.2l6-3.6-6-3.6Z"
      />
    </SvgBase>
  );
}

export function BoomplayLogo({ className, title = "Boomplay" }: Partial<LogoProps>) {
  // Abstract "B" glyph (brand-safe approximation)
  return (
    <SvgBase className={className} title={title} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M7 3h6.8c3.1 0 5.2 1.7 5.2 4.3 0 1.6-.8 2.8-2 3.4 1.6.6 2.6 2 2.6 3.8 0 3-2.4 5.5-6.2 5.5H7V3Zm6.6 7.1c1.6 0 2.5-.8 2.5-1.9 0-1.2-1-1.9-2.5-1.9H10v3.8h3.6Zm.3 7.6c2 0 3.1-1.1 3.1-2.5 0-1.4-1.1-2.4-3.1-2.4H10v4.9h3.9Z"
      />
    </SvgBase>
  );
}

export function AudiomackLogo({ className, title = "Audiomack" }: Partial<LogoProps>) {
  // Abstract waveform mark (brand-safe approximation)
  return (
    <SvgBase className={className} title={title} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M4 14.5c0-.55.45-1 1-1h1.5V10c0-.55.45-1 1-1s1 .45 1 1v3.5H10V7.5c0-.55.45-1 1-1s1 .45 1 1v6h1.5V9.5c0-.55.45-1 1-1s1 .45 1 1v4h1.5c.55 0 1 .45 1 1s-.45 1-1 1H5c-.55 0-1-.45-1-1Z"
      />
    </SvgBase>
  );
}


