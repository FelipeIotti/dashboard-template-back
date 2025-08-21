// ...existing code...
import { Role } from "@/modules/finances/dtos/role-enum";
import { User } from "@/modules/finances/entities/user";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { Optional } from "@/shared/types/optional";
import { User as PrismaUserModel } from "generated/prisma";

export class UserMapper {
  public static toDomain(record: PrismaUserModel): User;
  public static toDomain(records: PrismaUserModel[]): User[];
  public static toDomain(
    recordOrRecords: PrismaUserModel | PrismaUserModel[]
  ): User | User[] {
    if (Array.isArray(recordOrRecords)) {
      return recordOrRecords.map((r) => UserMapper.toDomainSingle(r));
    }
    return UserMapper.toDomainSingle(recordOrRecords);
  }
  private static toDomainSingle(record: PrismaUserModel): User {
    return User.create(
      {
        name: record.name,
        email: record.email,
        password_hash: record.password_hash,
        role: Role[record.role as keyof typeof Role],
        profile_picture: record.profile_picture ?? null,
        created_at: record.created_at,
        updated_at: record.updated_at ?? null,
      },
      new UniqueEntityID(record.id)
    );
  }

  // overloads for toPersistence: single or array
  // overloads for toPersistence: single or array
  public static toPersistence(
    user: User
  ): Optional<PrismaUserModel, "updated_at">;
  public static toPersistence(
    users: User[]
  ): Optional<PrismaUserModel, "updated_at">[];
  public static toPersistence(
    userOrUsers: User | User[]
  ):
    | Optional<PrismaUserModel, "updated_at">
    | Optional<PrismaUserModel, "updated_at">[] {
    if (Array.isArray(userOrUsers)) {
      return userOrUsers.map((c) => UserMapper.toPersistenceSingle(c));
    }
    return UserMapper.toPersistenceSingle(userOrUsers);
  }

  private static toPersistenceSingle(
    user: User
  ): Optional<PrismaUserModel, "updated_at"> {
    return {
      id: user.id?.toString?.() ?? undefined,
      name: user.name,
      email: user.email,
      password_hash: user.password_hash,
      profile_picture: user.profilePicture,
      role: user.role as unknown as PrismaUserModel["role"],
      updated_at: user.updatedAt,
      created_at: user.createdAt,
    };
  }
}
