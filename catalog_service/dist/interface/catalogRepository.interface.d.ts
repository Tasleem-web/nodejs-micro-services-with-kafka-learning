import Product from "../models/product.model";
export interface ICatalogRepository {
    create(data: Product): Promise<Product>;
    udpate(data: Product): Promise<Product>;
    delete(id: any): any;
    find(): Promise<Product[]>;
    findOne(id: number): Promise<Product>;
}
//# sourceMappingURL=catalogRepository.interface.d.ts.map