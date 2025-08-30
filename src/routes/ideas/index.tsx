import type { Idea } from "@/types";

import api from "@/lib/axios";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

const fetchIdeas = async (): Promise<Idea[]> => {
  const res = await api.get("/ideas");
  return res.data;
};

const ideasQueryOption = () => {
  return queryOptions({
    queryKey: ["ideas"],
    queryFn: () => fetchIdeas(),
  });
};
export const Route = createFileRoute("/ideas/")({
  loader: ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(ideasQueryOption());
  },
  component: IdeasPage,
});

function IdeasPage() {
  const { data: ideas } = useSuspenseQuery(ideasQueryOption());
  return (
    <div className="p-4 ">
      <h1 className="text-2xl font-bold mb-4">Ideas</h1>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {ideas.map((idea) => (
          <li 
            key={idea.id}
            className="border p-4 border-gray-300 bg-white rounded shadow flex flex-col justify-between"
            >
             <div>
              <h2 className="text-lg font-semibold">{idea.title}</h2>
              <p className="mt-2 text-gray-700">{idea.summary}</p>
             </div>
             <Link
               to="/ideas/$ideaId"
               params={{ideaId: idea.id.toString()}}
               className="bg-blue-500 px-4 py-2 text-center text-white mt-4 block rounded hover:bg-blue-700 transition"
             >
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
