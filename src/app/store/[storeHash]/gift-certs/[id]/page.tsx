// Not implemented yet

// Also rendered by the (root) dev alias at /gift-certs/[id], which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs/[id]"> | PageProps<"/gift-certs/[id]">): null {
  return null;
}
