import { GiftCertificatesPage } from "@/components/gift-certs-manager/gift-certificates/list/gift-certificates-page";
import { AuthorizedPage } from "@/components/layout/authorized-page";

// Also rendered by the (root) dev alias at /gift-certs, which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs"> | PageProps<"/gift-certs">) {
  return <AuthorizedPage params={params} searchParams={searchParams} pageComponent={GiftCertificatesPage} />;
}
