import { GiftCertificateDetailPage } from "@/components/gift-certs-manager/gift-certificates/detail/gift-certificate-detail-page";
import { AuthorizedPage } from "@/components/layout/authorized-page";

// Also rendered by the (root) dev alias at /gift-certs/[id], which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs/[id]"> | PageProps<"/gift-certs/[id]">) {
  return <AuthorizedPage params={params} searchParams={searchParams} pageComponent={GiftCertificateDetailPage} />;
}
