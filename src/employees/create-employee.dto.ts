import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateEmployeeDto {
  @IsString({ message: 'El userId debe ser texto' })
  @IsNotEmpty({ message: 'El userId es obligatorio' })
  userId!: string;

  @IsOptional()
  @IsString({ message: 'La especialidad debe ser texto' })
  @MaxLength(120, { message: 'La especialidad no puede superar 120 caracteres' })
  specialty?: string;

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser verdadero o falso' })
  isActive?: boolean;
}