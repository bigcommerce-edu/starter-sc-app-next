import { GiftCertificatesPage } from "@/components/gift-certs-manager/gift-certificates/list/gift-certificates-page";

// No AuthorizedPage wrapping yet - that lands once session/auth exists.
//
// Also rendered by the (root) dev alias at /gift-certs, which has no storeHash
// segment, so it accepts that route's props too.
export default function Page(props: PageProps<"/store/[storeHash]/gift-certs"> | PageProps<"/gift-certs">) {
  return <GiftCertificatesPage {...props} />;
}
