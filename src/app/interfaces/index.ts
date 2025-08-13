export interface BookDto {
  name: string,
  author: string,
  price: number,
  description: string
}
export interface Book extends BookDto {
  id: string,
}
