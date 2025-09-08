
import { UserId } from "../../shared/value-objects/user-id.js";

export interface UserAttributes {
  id: UserId;
  name: string;
}

export class UserEntity {
  private _id: UserId;
  private _name: string;

  constructor(attributes: UserAttributes) {
    this._id = attributes.id;
    this._name = attributes.name;
  }

  // getters
  get id(): UserId {
    return this._id;
  }
  get name(): string {
    return this._name;
  }

  // setters
  set name(name: string) {
    this._name = name;
  }

  reconstruct(attributes: UserAttributes) {
    this._id = attributes.id;
    this._name = attributes.name;
  }
}
