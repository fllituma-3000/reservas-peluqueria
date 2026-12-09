import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateBookingDto {
  @IsUUID('4', { message: 'El usuario debe estar registrado (customerUserId UUID válido)' })
  @IsNotEmpty({ message: 'El usuario debe estar registrado (customerUserId requerido)' })
  customerUserId!: string;

  @IsUUID('4', { message: 'El employeeId debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El empleado es obligatorio' })
  employeeId!: string;

  @IsArray({ message: 'Debe especificar al menos un servicio (serviceIds)' })
  @ArrayNotEmpty({ message: 'No se puede reservar sin especificar un servicio' })
  @IsUUID('4', { each: true, message: 'Cada serviceId debe ser un UUID válido' })
  serviceIds!: string[];

  @IsDateString({}, { message: 'startAt debe ser una fecha y hora válida en formato ISO' })
  startAt!: string;

  @IsOptional()
  @IsString({ message: 'Las notas deben ser texto' })
  @MaxLength(300, { message: 'Las notas no pueden superar 300 caracteres' })
  notes?: string;
}