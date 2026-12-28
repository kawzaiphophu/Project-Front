export function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="laptop">
      <div className="lid">
        <div className="screen">{children}</div>
      </div>
      <div className="base" />
    </div>
  );
}

export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone">
      <div className="screen">{children}</div>
    </div>
  );
}

export function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="browser">
      <div className="chrome">
        <span className="url">{url}</span>
      </div>
      <div className="screen">{children}</div>
    </div>
  );
}
