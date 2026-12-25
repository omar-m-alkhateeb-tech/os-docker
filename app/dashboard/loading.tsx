export function Skeleton() {
  return (
    <div role="status" aria-label="جارٍ تحميل البيانات" className="skeleton" />
  );
}
export default function Loading() {
  return (
    <>
      <Skeleton />
      <Skeleton />
    </>
  );
}
