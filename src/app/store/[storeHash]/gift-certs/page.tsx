// Also rendered by the (root) dev alias at /gift-certs, which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs"> | PageProps<"/gift-certs">): null {
  // TODO: Render GiftCertificatesPage
  return null;
}
