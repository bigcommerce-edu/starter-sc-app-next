import HomePage from "@/app/store/[storeHash]/page";

// This route exists only for MOCK/STATIC development, when there's no store hash
// context in the page request. The root layout enforces this by rendering an
// Unauthorized page instead of this page's content when hit in MULTITENANT mode.
// See `HomePage` for the real page route.
//
// TODO: Opt this dev-only route out of instant-navigation validation
//  - export const instant = false
//  - In MULTITENANT mode the (root) layout renders an unauthorized page in
//    place of this one, which validation reports as a dropped segment
export default function Page(props: PageProps<"/">) {
  return <HomePage {...props} />;
}
