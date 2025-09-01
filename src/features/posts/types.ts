export interface Author {
  username: string;
  bio: string | null; 
  image: string;
  following: boolean;
}


export interface Article {
  slug: string;
  title: string;
  description: string;
  tagList: string[];
  createdAt: string; 
  updatedAt: string;
  favorited: boolean;
  favoritesCount: number;
  author: Author; 
  body?:string
}


export interface ArticlesResponse {
  articles: Article[];
  articlesCount: number;
}

export interface GetPostsParams {
  tag?: string;
  author?: string;
  favorited?: string;
  limit?: number;
  offset?: number;
}

export interface CreateArticleData {
  title: string;
  description: string;
  body: string;
  tagList?: string[];
}