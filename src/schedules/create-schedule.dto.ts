import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreateScheduleDto {
  @IsString({ message: 'El employeeId debe ser texto' })
  @IsNotEmpty({ message: 'El employeeId es obligatorio' })
  employeeId!: string;

  @IsInt({ message: 'El día de la semana debe ser un número entero (0-6)' })
  @Min(0, { message: 'El día mínimo es 0 (domingo)' })
  @Max(6, { message: 'El día máximo es 6 (sábado)' })
  dayOfWeek!: number;

  @IsString({ message: 'La hora de inicio debe ser texto' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'La hora de inicio debe tener formato HH:mm (ej. 09:00)',
  })
  startTime!: string;

  @IsString({ message: 'La hora de fin debe ser texto' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'La hora de fin debe tener formato HH:mm (ej. 18:00)',
  })
  endTime!: string;

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser verdadero o falso' })
  isActive?: boolean;
}