import { AppError } from "@/shared/errors/app-error";
import { makeClient } from "@/tests/factories/make-client";
import { InMemoryClientsRepository } from "@/tests/repositories/in-memory-answers-repository";
import { CreateClientService } from "../create.service";

let inMemoryClientsRepository: InMemoryClientsRepository;
let sut: CreateClientService;

describe("Create Client", () => {
  beforeEach(() => {
    inMemoryClientsRepository = new InMemoryClientsRepository();
    sut = new CreateClientService(inMemoryClientsRepository);
  });

  it("should be able to create a client", async () => {
    const newClient = makeClient();

    const { client } = await sut.execute(newClient);

    expect(client.id).toEqual(expect.any(String));
  });

  it("should not be able to create a client with existing email", async () => {
    const newClient = makeClient();

    await sut.execute(newClient);

    await expect(sut.execute(newClient)).rejects.toBeInstanceOf(AppError);
  });
});
