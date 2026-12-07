export default function ProductLoadState({ loading, error, onRetry }) {
  if (loading) {
    return (
      <div role="status" aria-live="polite" className="rounded-[20px] border border-black/10 bg-white p-10 text-center text-black/60">
        <span aria-hidden="true" className="mx-auto mb-4 block h-7 w-7 rounded-full border-2 border-black/10 border-t-black/60 motion-safe:animate-spin" />
        Đang tải sản phẩm…
      </div>
    );
  }

  return (
    <div role="alert" className="rounded-[20px] border border-black/10 bg-white p-10 text-center">
      <p className="font-medium">Chưa tải được sản phẩm</p>
      <p className="mt-2 text-sm text-black/60">{error}</p>
      <button type="button" onClick={onRetry} className="mt-5 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
        Thử lại
      </button>
    </div>
  );
}
