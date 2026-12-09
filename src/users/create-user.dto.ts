import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Debe ingresar un correo electrónico válido' })
  @MaxLength(150, { message: 'El correo no puede superar 150 caracteres' })
  email!: string;

  @IsString({ message: 'La contraseña debe ser texto' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @MaxLength(120, { message: 'La contraseña no puede superar 120 caracteres' })
  password!: string;

  @IsString({ message: 'El nombre completo debe ser texto' })
  @IsNotEmpty({ message: 'El nombre completo es obligatorio' })
  @MaxLength(120, { message: 'El nombre no puede superar 120 caracteres' })
  fullName!: string;
}