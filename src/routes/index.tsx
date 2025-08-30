import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb } from "lucide-react";
import { ideasQueryOption } from "@/api/queryOptions";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(ideasQueryOption());
  },
  component: App,
});

function App() {
  const { data: ideas } = useSuspenseQuery(ideasQueryOption());
  const latestIdeas = ideas
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 3);

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between gap-10 ">
        <section className="flex flex-col gap-4">
          <Lightbulb className="text-yellow-500 w-20 h-20 hover:text-yellow-400 transition" />
          <h1 className="text-4xl font-bold text-gray-800">Welcome to IdeaDrop</h1>
          <p className="text-gray-700 max-w-xs">
            Share, explore, and build on the best startup ideas and side hustles
          </p>
        </section>

        <section className="flex-1" >
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Latest Ideas</h2>
          <ul className="space-y-4">
            {latestIdeas.map((idea) => (
              <li
                key={idea.id}
                className="border rounded p-2 border-gray-300 shadow"  
              >
                <h3 className="font-semibold">{idea.title}</h3>
                <p className="text-sm text-gray-600 mb-1">{idea.summary}</p>
                <Link 
                  to="/ideas/$ideaId" 
                  params={{ ideaId: idea.id }}
                  className="text-blue-500 hover:underline hover:text-blue-600"
                >
                  Read more
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/ideas" className="bg-blue-500 text-white block rounded text-center mt-4 px-4 py-1 hover:bg-blue-600 hover:scale-102 active:scale-101 transition">View All Ideas</Link>
        </section>
      </div>
    </>
  );
}
