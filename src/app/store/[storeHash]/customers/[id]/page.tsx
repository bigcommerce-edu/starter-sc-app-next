import { Suspense } from "react";
import { CustomerDetailPage } from "@/components/gift-certs-manager/customers/detail/customer-detail-page";
import { AuthorizedPage } from "@/components/layout/authorized-page";
import { ContentFallback } from "@/components/layout/content-fallback";

// Also rendered by the (root) dev alias at /customers/[id], which has no storeHash
// segment, so it accepts that route's props too.
export default function Page({
  params,
  searchParams,
}: PageProps<"/store/[storeHash]/customers/[id]"> | PageProps<"/customers/[id]">) {
  return (
    <Suspense fallback={<ContentFallback />}>
      {/* Content fallback because AuthorizedPage must perform auth check based on session cookie */}
      <AuthorizedPage params={params} searchParams={searchParams} pageComponent={CustomerDetailPage} />
    </Suspense>
  );
}
