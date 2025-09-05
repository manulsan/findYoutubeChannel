export interface PageInfo {
  totalResults?: number;
  resultsPerPage?: number;
}
export interface Pagination {
  pageCurrent: number;
  nextPageToken?: string | undefined;
  prevPageToken?: string | undefined;
  pageInfo?: PageInfo | undefined;
}
