export default function HomePage({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]"> | PageProps<"/">) {
  // TODO: Replace this placeholder with a pass-through to the real Gift
  // Certificates list, now that page exists.
  return <p>Welcome to the Gift Certificates Manager.</p>;
}
