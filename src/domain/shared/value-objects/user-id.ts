import { ulid } from "ulid";

export class UserId {
  private readonly _value: string;

  constructor(value?: string) {
    this._value = value || ulid();
  }

  // getter
  get value() {
    return this._value;
  }
}
