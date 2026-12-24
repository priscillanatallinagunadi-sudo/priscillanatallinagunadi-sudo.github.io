export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="drape left" aria-hidden="true" />
      <div className="drape right" aria-hidden="true" />
      {children}
    </>
  );
}
