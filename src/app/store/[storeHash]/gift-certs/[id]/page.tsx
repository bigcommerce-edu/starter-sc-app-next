import { Suspense } from "react";
import { GiftCertificateDetailPage } from "@/components/gift-certs-manager/gift-certificates/detail/gift-certificate-detail-page";
import { AuthorizedPage } from "@/components/layout/authorized-page";
import { ContentFallback } from "@/components/layout/content-fallback";

// Also rendered by the (root) dev alias at /gift-certs/[id], which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs/[id]"> | PageProps<"/gift-certs/[id]">) {
  return (
    <Suspense fallback={<ContentFallback />}>
      {/* Content fallback because AuthorizedPage must perform auth check based on session cookie */}
      <AuthorizedPage params={params} searchParams={searchParams} pageComponent={GiftCertificateDetailPage} />
    </Suspense>
  );
}
