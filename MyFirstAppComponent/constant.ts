export type RootStackParamList = {
  App: undefined;
  A: undefined;           // No params
  B: { name: string };    // B expects name
  Home: undefined;
  FetchAPI: undefined;
  AxiosAPI: undefined;
};

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
