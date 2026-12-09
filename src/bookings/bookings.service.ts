import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateBookingDto } from './create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBookingDto) {
    // 1. Validar que el usuario exista y esté registrado (no eliminado)
    const customer = await this.prisma.user.findFirst({
      where: {
        id: dto.customerUserId,
        deletedAt: null,
      },
    });

    if (!customer) {
      throw new NotFoundException('El usuario no está registrado o no existe');
    }

    // Validar que el empleado exista y esté activo
    const employee = await this.prisma.employee.findFirst({
      where: {
        id: dto.employeeId,
        deletedAt: null,
        isActive: true,
      },
    });

    if (!employee) {
      throw new NotFoundException('El empleado no existe o no está activo');
    }

    // 2. Validar que se especifiquen servicios válidos y activos
    const uniqueServiceIds = [...new Set(dto.serviceIds)];
    const services = await this.prisma.service.findMany({
      where: {
        id: { in: uniqueServiceIds },
        deletedAt: null,
        isActive: true,
      },
    });

    if (services.length !== uniqueServiceIds.length) {
      throw new BadRequestException(
        'Uno o más servicios no existen, no están activos o no fueron especificados correctamente',
      );
    }

    const startAt = new Date(dto.startAt);
    if (Number.isNaN(startAt.getTime())) {
      throw new BadRequestException('La fecha de inicio no es válida');
    }

    const totalDurationMinutes = services.reduce(
      (acc, item) => acc + item.durationMinutes,
      0,
    );
    const endAt = new Date(startAt.getTime() + totalDurationMinutes * 60 * 1000);

    // 3. Validar que el empleado no tenga otra cita a la misma hora
    const overlappingBooking = await this.prisma.booking.findFirst({
      where: {
        employeeId: dto.employeeId,
        deletedAt: null,
        status: { not: 'cancelled' },
        startAt: { lt: endAt },
        endAt: { gt: startAt },
      },
    });

    if (overlappingBooking) {
      throw new ConflictException(
        'El empleado ya tiene una reserva asignada en ese horario',
      );
    }

    // Calcular total y anticipo del 10%
    const totalAmountNum = services.reduce(
      (acc, item) => acc + Number(item.price),
      0,
    );
    const depositRequiredNum = Number((totalAmountNum * 0.1).toFixed(2));

    return this.prisma.booking.create({
      data: {
        customerUserId: dto.customerUserId,
        employeeId: dto.employeeId,
        startAt,
        endAt,
        totalAmount: totalAmountNum.toFixed(2),
        depositRequired: depositRequiredNum.toFixed(2),
        bookingServices: {
          create: services.map((s) => ({
            serviceId: s.id,
            unitPrice: s.price,
            durationMinutes: s.durationMinutes,
          })),
        },
      },
      include: {
        bookingServices: true,
      },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      where: { deletedAt: null },
      include: {
        bookingServices: true,
      },
      orderBy: { startAt: 'asc' },
    });
  }
}