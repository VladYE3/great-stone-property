export type NewsItem = {
  title: string;
  link: string;
  date: string;
  img?: string;
  text?: string;
};

export type NewsResponse = {
  updated?: string;
  items: NewsItem[];
};
