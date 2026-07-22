import { ICatalogRepository } from "../interface/catalogRepository.interface";
export declare class CatalogService {
    #private;
    constructor(repository: ICatalogRepository);
    createProduct(input: any): void;
    updateProduct(input: any): void;
    getProducts(limits: number, offset: number): void;
    getProduct(id: number): void;
    deleteProduct(id: number): void;
}
//# sourceMappingURL=catalog.service.d.ts.map