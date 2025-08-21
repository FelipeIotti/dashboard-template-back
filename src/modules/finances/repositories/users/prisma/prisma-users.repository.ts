import { User } from "@/modules/finances/entities/user";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { prisma } from "@/shared/lib";
import { PaginationParams } from "@/shared/types/pagination-params";
import { Role } from "generated/prisma";
import { UserMapper } from "../users.mapper";
import { UsersRepository } from "../users.repository";

export class PrismaUsersRepository implements UsersRepository {
  async findById(id: UniqueEntityID): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        id: id.toString(),
      },
    });

    if (!user) return null;

    return UserMapper.toDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) return null;

    return UserMapper.toDomain(user);
  }

  async list(params: PaginationParams): Promise<User[]> {
    const users = await prisma.user.findMany({
      skip: (params.page - 1) * 20,
      take: 20,
    });

    return UserMapper.toDomain(users);
  }

  async create(data: User): Promise<User> {
    const user = await prisma.user.create({
      data: {
        id: data.id.toString(),
        name: data.name,
        email: data.email,
        password_hash: data.password_hash,
        profile_picture: data.profilePicture,
        role: Role[data.role.toUpperCase() as keyof typeof Role],
        created_at: data.createdAt,
        updated_at: null,
      },
    });

    return UserMapper.toDomain(user);
  }

  async edit(data: User, id: UniqueEntityID): Promise<User> {
    const user = await prisma.user.update({
      where: {
        id: id.toString(),
      },
      data: {
        name: data.name,
        email: data.email,
        profile_picture: data.profilePicture,
        role: Role[data.role.toUpperCase() as keyof typeof Role],
        created_at: data.createdAt,
        updated_at: data.updatedAt,
      },
    });

    return UserMapper.toDomain(user);
  }

  async delete(id: UniqueEntityID) {
    await prisma.user.delete({
      where: {
        id: id.toString(),
      },
    });
  }
}
