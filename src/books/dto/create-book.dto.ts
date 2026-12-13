import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';
export class CreateBookDto {
  @IsString() @IsNotEmpty() judul: string;
  @IsString() @IsNotEmpty() penulis: string;
  @IsString() @IsNotEmpty() penerbit: string;
  @IsInt() @Min(1000) @Max(3000) tahun_terbit: number;
  @IsInt() @Min(0) stok: number;
}
