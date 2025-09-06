export type Idea = {
  _id: string;
  title: string;
  description: string;
  user: string;
  summary: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
};

export type AuthResponseType = {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
};
