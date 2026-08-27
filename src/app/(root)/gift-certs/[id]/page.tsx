import GiftCertificateDetailPage from "@/app/store/[storeHash]/gift-certs/[id]/page";

// This route exists only for MOCK/STATIC development, when there's no store hash
// context in the page request.
// See `GiftCertificateDetailPage` for the real page route.
//
// TODO: Opt this dev-only route out of instant-navigation validation
//  - export const instant = false
//  - In MULTITENANT mode the (root) layout renders an unauthorized page in
//    place of this one, which validation reports as a dropped segment
export default function Page(props: PageProps<"/gift-certs/[id]">) {
  return <GiftCertificateDetailPage {...props} />;
}
