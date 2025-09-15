export interface Icategory {
  pageNumber: number;
  pageSize: number;
  totalNumberOfPages: number;
  totalNumberOfRecords: number;
  data: IcategoryData;
}
export interface IcategoryData {
  creationDate: string;
  id: number;
  modificationDate: string;
  name: string;
}
