import GiftCertificateDetailPage from "@/app/store/[storeHash]/gift-certs/[id]/page";

// This route exists only for MOCK/STATIC development, when there's no store hash
// context in the page request.
// See `GiftCertificateDetailPage` for the real page route.
//
// In MULTITENANT mode the (root) layout renders an unauthorized page in place
// of this one, which Next's instant-navigation validation reports as a dropped
// segment. This route is dev-only, so it opts out. The opt-out has to be on
// the page: `instant = false` on a layout doesn't cover its child pages.
export const instant = false;

export default function Page(props: PageProps<"/gift-certs/[id]">) {
  return <GiftCertificateDetailPage {...props} />;
}
