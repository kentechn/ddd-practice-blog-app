import type { ArticleEntity } from "../../domain/core/article/article-entity.js";
import type { CommentEntity } from "../../domain/core/article/comment-entity.js";

export interface IArticleRepository {
  findById(id: string): Promise<ArticleEntity | null>;
  addComment(comment: CommentEntity): Promise<CommentEntity>;
}