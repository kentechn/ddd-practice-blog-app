import { ulid } from "ulid";
import type { UserId } from "../../shared/value-objects/user-id.js";
import { CommentEntity } from "./comment-entity.js";

export interface ArticleAttributes {
  id?: string;
  title: string;
  content: string;
  authorId: UserId;
  comments?: CommentEntity[];
}

export class ArticleEntity {
  private _id: string;
  private _title: string;
  private _content: string;
  private _authorId: UserId;
  private _comments: CommentEntity[];

  constructor(attributes: ArticleAttributes) {
    if (!attributes.id || attributes.id === "") {
      this._id = ulid();
    } else {
      this._id = attributes.id;
    }
    this._title = attributes.title;
    this._content = attributes.content;
    this._authorId = attributes.authorId;
    this._comments = attributes.comments || [];
  }

  static reconstruct(attributes: ArticleAttributes) {
    return new ArticleEntity(
      {
        id: attributes.id,
        title: attributes.title,
        content: attributes.content,
        authorId: attributes.authorId,
        comments: attributes.comments || [],
      }
    );
  }

  get commentCount(): number {
    return this._comments.length;
  }

  get id(): string {
    return this._id;
  }

  get title(): string {
    return this._title;
  }
  get content(): string {
    return this._content;
  }
  get authorId() {
    return this._authorId.value;
  }
  get comments(): CommentEntity[] {
    return this._comments;
  }
}
