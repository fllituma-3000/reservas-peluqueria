import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export enum CancellationResolution {
  RESCHEDULE = 'reschedule',
  REFUND = 'refund',
}

export class CreateBookingDto {
  @IsString({ message: 'El clientId debe ser texto' })
  @IsNotEmpty({ message: 'El clientId es obligatorio' })
  clientId!: string;

  @IsString({ message: 'El employeeId debe ser texto' })
  @IsNotEmpty({ message: 'El employeeId es obligatorio' })
  employeeId!: string;

  @IsString({ message: 'El serviceId debe ser texto' })
  @IsNotEmpty({ message: 'El serviceId es obligatorio' })
  serviceId!: string;

  @IsDateString({}, { message: 'La fecha/hora de inicio debe ser una fecha ISO válida' })
  startAt!: string;

  @IsOptional()
  @IsString({ message: 'Las notas deben ser texto' })
  @MaxLength(300, { message: 'Las notas no pueden superar 300 caracteres' })
  notes?: string;
}

export class CancelBookingDto {
  @IsString({ message: 'El motivo de cancelación debe ser texto' })
  @IsNotEmpty({ message: 'El motivo de cancelación es obligatorio' })
  @MaxLength(300, { message: 'El motivo no puede superar 300 caracteres' })
  reason!: string;

  @IsEnum(CancellationResolution, {
    message: 'La resolución debe ser reschedule o refund',
  })
  resolution!: CancellationResolution;
}