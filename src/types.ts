export type Idea = {
  _id: string;
  title: string;
  description: string;
  user: string;
  summary: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string
};
