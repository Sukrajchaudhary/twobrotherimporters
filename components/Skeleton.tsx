export default function Skeleton({ store = false }: { store?: boolean }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-7xl animate-pulse space-y-6 p-4 sm:p-8"
    >
      <div className="h-8 w-48 rounded-lg bg-slate-200" />
      {store ? (
        <div className="h-72 rounded-2xl bg-slate-200" />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-24 rounded-xl bg-slate-200" />
          ))}
        </div>
      )}
      <div
        className={
          store ? "grid grid-cols-2 gap-4 sm:grid-cols-4" : "space-y-4"
        }
      >
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-100 bg-white p-4"
          >
            <div
              className={
                (store ? "h-40" : "h-5") + " mb-3 rounded-lg bg-slate-200"
              }
            />
            <div className="h-4 w-2/3 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
