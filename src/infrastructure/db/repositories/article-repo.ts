import type { IArticleRepository } from "../../../application/article/article-interface.js";
import { ArticleEntity } from "../../../domain/core/article/article-entity.js";
import { CommentEntity } from "../../../domain/core/article/comment-entity.js";
import { UserId } from "../../../domain/shared/value-objects/user-id.js";

const user = {
  id: "user-1",
  name: "John Doe",
}

const comments = [
  {
    id: "comment-1",
    articleId: "1",
    userId: "user-1",
    content: "コメント1",
  },
  {
    id: "comment-2",
    articleId: "1",
    userId: "user-1",
    content: "コメント2",
  },
  {
    id: "comment-3",
    articleId: "2",
    userId: "user-1",
    content: "コメント3",
  },
]

const articles = [
  {
    id: "1",
    title: "First Article",
    content: "This is the content of the first article.",
    user: user,
    comments: comments.filter(comment => comment.articleId === "1"),
  },
  {
    id: "2",
    title: "Second Article",
    content: "This is the content of the second article.",
    user: user,
    comments: comments.filter(comment => comment.articleId === "2"),
  },
]

export const articleRepository: IArticleRepository = {
  async findById(articleId) {
    const article = articles.find(article => article.id === articleId);

    if (!article) {
      return null;
    }

    return ArticleEntity.reconstruct({
      id: article.id,
      title: article.title,
      content: article.content,
      authorId: new UserId(article.user.id),
    });
  },
  async addComment(comment) {
    const addedComment = {
      id: "comment-new",
      articleId: comment.articleId,
      userId: new UserId(comment.userId),
      content: comment.content,
    };

    return CommentEntity.reconstruct(addedComment);
  }
};
