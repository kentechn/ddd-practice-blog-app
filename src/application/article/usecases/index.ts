import { articleRepository } from "../../../infrastructure/db/repositories/article-repo.js";
import { AddCommentUseCase } from "./add-comment/add-comment-usecase.js";

export const addCommentUseCase = new AddCommentUseCase(articleRepository);
