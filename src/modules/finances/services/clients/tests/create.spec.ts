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
    console.log(newClient, client);
    expect(client.id).toEqual(expect.any(String));
  });
});
