export class Brand {
    slug: string;
    name: string;
    categoryIds: import("mongoose").Types.ObjectId[];
    folderId: string;
    logo: string;
}
