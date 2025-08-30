import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ideaQueryOptions } from "@/api/queryOptions";

export const Route = createFileRoute("/ideas/$ideaId/")({
  loader: async ({ params, context: { queryClient } }) => {
    return await queryClient.ensureQueryData(ideaQueryOptions(params.ideaId));
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { ideaId } = Route.useParams();
  const { data: idea } = useSuspenseQuery(ideaQueryOptions(ideaId));
  return (
    <div className="p-4">
      <Link
        className="text-blue-400 hover:text-blue-600 transition underline"
        to="/ideas"
      >
        Back to Ideas
      </Link>
      <h2 className="text-2xl font-bold mt-2">{idea.title}</h2>
      <p className="mt-2">{idea.description}</p>
    </div>
  );
}
