import { createFileRoute } from "@tanstack/react-router";

const fetchIdea = async (ideaId: string) => {
  const res = await fetch(`/api/ideas/${ideaId}`);
  if (!res.ok) throw new Error("Failed to fetch idea!");

  return await res.json();
};
export const Route = createFileRoute("/ideas/$ideaId/")({
  loader: ({ params }) => fetchIdea(params.ideaId),
  component: RouteComponent,
});

function RouteComponent() {
  // const {ideaId} =  Route.useParams();
  const idea = Route.useLoaderData();
  return <div>{idea.title}</div>;
}
