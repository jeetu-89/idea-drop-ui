import type { Idea } from "@/types";

import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import api from "@/lib/axios";

const fetchIdea = async (ideaId: string): Promise<Idea> => {
  // const res = await fetch(`/api/ideas/${ideaId}`);
  // if (!res.ok) throw new Error("Failed to fetch idea!");

  // return await res.json();
  const res = await api.get(`/ideas/${ideaId}`);
  return res.data;
};

const ideaQueryOptions = (ideaId: string) => {
  return queryOptions({
    queryKey: ["idea", ideaId],
    queryFn: () => fetchIdea(ideaId),
  });
};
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
      <Link className="text-blue-400 hover:text-blue-600 transition underline" to="/ideas">
        Back to Ideas
      </Link>
      <h2 className="text-2xl font-bold mt-2">{idea.title}</h2>
      <p className="mt-2">{idea.description}</p>
    </div>
  );
}
