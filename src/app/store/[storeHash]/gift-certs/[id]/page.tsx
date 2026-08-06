import { GiftCertificateDetailPage } from "@/components/gift-certs-manager/gift-certificates/detail/gift-certificate-detail-page";

// No AuthorizedPage wrapping yet - that lands once session/auth exists.
//
// Also rendered by the (root) dev alias at /gift-certs/[id], which has no storeHash
// segment, so it accepts that route's props too.
export default function Page(props: PageProps<"/store/[storeHash]/gift-certs/[id]"> | PageProps<"/gift-certs/[id]">) {
  return <GiftCertificateDetailPage {...props} />;
}
