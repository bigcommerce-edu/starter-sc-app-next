import HomePage from "@/app/store/[storeHash]/page";

// This route exists only for MOCK/STATIC development, when there's no store hash
// context in the page request. The root layout enforces this by rendering an
// Unauthorized page instead of this page's content when hit in MULTITENANT mode.
// See `HomePage` for the real page route.
//
// In MULTITENANT mode the (root) layout renders an unauthorized page in place
// of this one, which Next's instant-navigation validation reports as a dropped
// segment. This route is dev-only, so it opts out. The opt-out has to be on
// the page: `instant = false` on a layout doesn't cover its child pages.
export const instant = false;

export default function Page(props: PageProps<"/">) {
  return <HomePage {...props} />;
}
