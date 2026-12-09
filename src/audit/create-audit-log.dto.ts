import {
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAuditLogDto {
  @IsString({ message: 'La acción debe ser texto' })
  @IsNotEmpty({ message: 'La acción es obligatoria' })
  @MaxLength(100, { message: 'La acción no puede superar 100 caracteres' })
  action!: string;

  @IsString({ message: 'La entidad debe ser texto' })
  @IsNotEmpty({ message: 'La entidad es obligatoria' })
  @MaxLength(80, { message: 'La entidad no puede superar 80 caracteres' })
  entity!: string;

  @IsOptional()
  @IsString({ message: 'El entityId debe ser texto' })
  entityId?: string;

  @IsOptional()
  @IsString({ message: 'El actorId debe ser texto' })
  actorId?: string;

  @IsOptional()
  @IsObject({ message: 'metadata debe ser un objeto JSON' })
  metadata?: Record<string, unknown>;
}