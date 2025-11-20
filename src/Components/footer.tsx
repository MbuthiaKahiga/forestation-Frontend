
export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-[11px] text-slate-500">© {new Date().getFullYear()} ForestWatch. Prototype interface for GEE-based forest monitoring.</p>
        <p className="text-[11px] text-slate-500">Built for research & demonstration – figures shown are placeholders.</p>
      </div>
    </footer>
  );
}
