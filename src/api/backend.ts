import type { Idea } from "@/types";
import api from "@/lib/axios";

export const fetchIdea = async (ideaId: string): Promise<Idea> => {
  // const res = await fetch(`/api/ideas/${ideaId}`);
  // if (!res.ok) throw new Error("Failed to fetch idea!");

  // return await res.json();
  const res = await api.get(`/ideas/${ideaId}`);
  return res.data;
};

export const fetchIdeas = async (): Promise<Idea[]> => {
  const res = await api.get("/ideas");
  return res.data;
};