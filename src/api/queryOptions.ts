import { queryOptions } from "@tanstack/react-query";
import { fetchIdea, fetchIdeas } from "./backend";

export const ideaQueryOptions = (ideaId: string) => {
  return queryOptions({
    queryKey: ["idea", ideaId],
    queryFn: () => fetchIdea(ideaId),
  });
};

export const ideasQueryOption = () => {
  return queryOptions({
    queryKey: ["ideas"],
    queryFn: () => fetchIdeas(),
  });
};