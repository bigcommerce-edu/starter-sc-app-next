import { Suspense } from "react";
import { GiftCertificatesPage } from "@/components/gift-certs-manager/gift-certificates/list/gift-certificates-page";
import { AuthorizedPage } from "@/components/layout/authorized-page";
import { ContentFallback } from "@/components/layout/content-fallback";

// Also rendered by the (root) dev alias at /gift-certs, which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/gift-certs"> | PageProps<"/gift-certs">) {
  return (
    <Suspense fallback={<ContentFallback />}>
      {/* Content fallback because AuthorizedPage must perform auth check based on session cookie */}
      <AuthorizedPage params={params} searchParams={searchParams} pageComponent={GiftCertificatesPage} />
    </Suspense>
  );
}
