import apiClient from "@/lib/apiClient";
import { Article, ArticlesResponse, CreateArticleData, GetPostsParams } from "../types";

export const getPosts = (params: GetPostsParams): Promise<ArticlesResponse> => {
  return apiClient
    .get<ArticlesResponse>('/articles', { params }) 
    .then(res => res.data);
};


export const getArticleBySlug = (slug: string): Promise<Article> => {
  return apiClient
    .get<{ article: Article }>(`/articles/${slug}`)
    .then(res => res.data.article);
};


