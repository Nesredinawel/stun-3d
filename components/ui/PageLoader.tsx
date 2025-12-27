"use client";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white dark:bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-black dark:border-white border-t-transparent" />
        <p className="text-sm opacity-70">Loading experience…</p>
      </div>
    </div>
  );
}
