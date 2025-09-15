
export interface IRecipes {
  pageNumber: number;
  pageSize: number;
  totalNumberOfPages: number;
  totalNumberOfRecords: number;
  data:IRecipesData;
}
export interface IRecipesData {
  creationDate: string;
  id: number;
  modificationDate: string;
  name: string;
   imagePath:string;
      description:string;
      price: number,
     tag:ITag;
}
export interface ITag {
  id: number;
  name: string;
  creationDate: string;
  modificationDate: string;
}