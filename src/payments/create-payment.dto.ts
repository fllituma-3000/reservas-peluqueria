import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  TRANSFER = 'transfer',
}

export class CreatePaymentDto {
  @IsString({ message: 'El bookingId debe ser texto' })
  @IsNotEmpty({ message: 'El bookingId es obligatorio' })
  bookingId!: string;

  @IsNumber({}, { message: 'El monto debe ser numérico' })
  @Min(0.01, { message: 'El monto debe ser mayor a 0' })
  amount!: number;

  @IsEnum(PaymentMethod, {
    message: 'El método de pago debe ser cash, card o transfer',
  })
  method!: PaymentMethod;

  @IsOptional()
  @IsString({ message: 'La referencia debe ser texto' })
  reference?: string;
}