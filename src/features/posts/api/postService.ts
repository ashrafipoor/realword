import apiClient from "@/lib/apiClient";
import { Article, ArticlesResponse, CreateArticleData, GetPostsParams } from "../types";
import { mockPosts } from "./mockData";

export const getPosts = async (params: GetPostsParams): Promise<ArticlesResponse> => {
if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true') {
    const { limit = 9, offset = 0 } = params;

    await new Promise(resolve => setTimeout(resolve, 300));

    const paginatedArticles = mockPosts.articles.slice(offset, offset + limit);

    return {
      articles: paginatedArticles, 
      articlesCount: mockPosts.articles.length, 
    };
  }
  return apiClient
    .get<ArticlesResponse>('/articles', { params })
    .then(res => res.data);
};

export const getArticleBySlug = async (slug: string): Promise<{ article: Article }> => {
  if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true') {
    
    await new Promise(resolve => setTimeout(resolve, 200));

    const foundArticle = mockPosts.articles.find(post => post.slug === slug);

    if (!foundArticle) {
      throw new Error('Article not found');
    }

    return {
      article: foundArticle,
    };
  }

  return apiClient
    .get<{ article: Article }>(`/articles/${slug}`)
    .then(res => res.data);
};


