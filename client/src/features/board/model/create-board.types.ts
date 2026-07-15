export interface CreateBoardDto {
  projectId: string;

  name: string;

  description?: string;

  position: number;
}
