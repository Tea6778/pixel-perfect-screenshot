import { createFileRoute } from "@tanstack/react-router";
import { Hero, FactsStrip, Actions, GalleryPreview, WorldMap, Closing } from "@/components/site/sections";
import { metadata } from "@/lib/site-data";
export const Route = createFileRoute("/")({
  head: () => metadata("Every thread counts", "Give clothes a longer life. Discover sewing, repair, upcycling and thoughtful textile recycling with La Genre."),
  component: Index,
});
function Index() {
  return <><Hero /><FactsStrip /><Actions /><GalleryPreview /><WorldMap /><Closing /></>;
}
