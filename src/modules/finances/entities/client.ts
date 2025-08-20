import { Entity } from "@/shared/entities/entity";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { Optional } from "@/shared/types/optional";
import { ClientDTO } from "../dtos/client-DTO";

export class Client extends Entity<ClientDTO> {
  get id(): UniqueEntityID {
    return super.id;
  }
  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get createdAt() {
    return this.props.created_at;
  }

  get updatedAt() {
    return this.props.updated_at;
  }

  get data() {
    const client = {
      id: this.id.toValue(),
      ...this.props,
    };
    return client;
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

  static create(
    props: Optional<ClientDTO, "created_at" | "updated_at">,
    id?: UniqueEntityID
  ) {
    const client = new Client(
      {
        ...props,
        updated_at: props.updated_at ?? null,
        created_at: props.created_at ?? new Date(),
      },
      id
    );

    return client;
  }
}
