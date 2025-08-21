import { Entity } from "@/shared/entities/entity";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { Optional } from "@/shared/types/optional";
import { Role } from "../dtos/role-enum";
import { UserDTO } from "../dtos/user-DTO";

export class User extends Entity<UserDTO> {
  get id(): UniqueEntityID {
    return super.id;
  }
  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get password_hash() {
    return this.props.password_hash;
  }

  get profilePicture(): string | null {
    return this.props?.profile_picture;
  }

  get role(): Role {
    return this.props?.role;
  }

  get createdAt() {
    return this.props.created_at;
  }

  get updatedAt() {
    return this.props.updated_at;
  }

  get data() {
    const user = {
      id: this.id.toValue(),
      ...this.props,
    };
    return user;
  }

  private touch() {
    this.props.updated_at = new Date();
  }

  set name(name: string) {
    this.props.name = name;
    this.touch();
  }

  set email(email: string) {
    this.props.email = email;
    this.touch();
  }

  set role(role: Role) {
    this.props.role = role;
    this.touch();
  }

  set profilePicture(profilePicture: string | null) {
    this.props.profile_picture = profilePicture;
    this.touch();
  }

  set password_hash(password_hash: string) {
    this.props.password_hash = password_hash;
    this.touch();
  }

  static create(
    props: Optional<UserDTO, "created_at" | "updated_at">,
    id?: UniqueEntityID
  ) {
    const user = new User(
      {
        ...props,
        updated_at: props.updated_at ?? null,
        created_at: props.created_at ?? new Date(),
      },
      id
    );

    return user;
  }
}
