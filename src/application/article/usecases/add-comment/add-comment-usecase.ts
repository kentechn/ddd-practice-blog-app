import { CommentEntity } from "../../../../domain/core/article/comment-entity.js";
import { UserId } from "../../../../domain/shared/value-objects/user-id.js";
import type { IArticleRepository } from "../../article-interface.js";


export interface AddCommentCmd {
  articleId: string;
  userId: string;
  content: string;
}

export class AddCommentUseCase {
  constructor(private articleRepository: IArticleRepository) {}

  async execute(command: AddCommentCmd): Promise<CommentEntity> {
    const article = await this.articleRepository.findById(command.articleId);
    if (!article) {
      throw new Error("Article not found");
    }

    // 5件以上コメントできない
    if (article.commentCount >= 5) {
      throw new Error("Cannot add more than 5 comments");
    }

    // 本当は、authenticationの仕組みを使って、ログインユーザーを取得する
    // ここでは、コマンドのuserIdを使うことにする
    const userId = new UserId(command.userId);
    const comment = new CommentEntity({
      articleId: command.articleId,
      userId: userId,
      content: command.content,
    });

    return await this.articleRepository.addComment(comment);
  }
}
