import type { UserId } from "../../shared/value-objects/user-id.js";

export interface CommentAttributes {
  id?: string;
  articleId: string;
  userId: UserId;
  content: string;
}

export class CommentEntity {
  private _id?: string;
  private _articleId: string;
  private _userId: UserId;
  private _content: string;

  constructor(attributes: CommentAttributes) {

    if (!attributes.content || attributes.content.trim() === "") {
      throw new Error("Invalid content");
    }

    if (attributes.content.length > 500) {
      throw new Error("Content is too long");
    }

    this._id = attributes.id;
    this._articleId = attributes.articleId;
    this._userId = attributes.userId;
    this._content = attributes.content;
  }

   static reconstruct(attributes: CommentAttributes) {
    if (!attributes.id) {
      throw new Error("Invalid id");
    }

    return new CommentEntity({
      id: attributes.id,
      articleId: attributes.articleId,
      userId: attributes.userId,
      content: attributes.content,
    });
  }

  get id() {
    return this._id;
  }
  get articleId(): string {
    return this._articleId;
  }
  get userId() {
    return this._userId.value;
  }
  get content(): string {
    return this._content;
  }

}