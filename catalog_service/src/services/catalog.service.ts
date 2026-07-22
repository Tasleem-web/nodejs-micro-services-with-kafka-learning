import { ICatalogRepository } from "../interface/catalogRepository.interface";

export class CatalogService {

  #repository: ICatalogRepository;

  constructor(repository: ICatalogRepository) {
    this.#repository = repository;
  }

  createProduct(input: any) { }

  updateProduct(input: any) { }

  getProducts(limits: number, offset: number) { }

  getProduct(id: number) { }

  deleteProduct(id: number) { }
}