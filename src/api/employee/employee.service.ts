import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { EmployeeRepository } from './employee.repository';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { EmployeeQueryDto } from './dto/employee-query.dto';

@Injectable()
export class EmployeeService {
  constructor(private readonly employeeRepository: EmployeeRepository) {}

  async create(createEmployeeDto: CreateEmployeeDto) {
    const existing = await this.employeeRepository.findByEmail(
      createEmployeeDto.email,
    );
    if (existing) {
      throw new ConflictException('Employee with this email already exists');
    }
    return this.employeeRepository.create(createEmployeeDto);
  }

  async findAll(queryDto: EmployeeQueryDto) {
    return this.employeeRepository.findAll(queryDto);
  }

  async findOne(id: string) {
    const employee = await this.employeeRepository.findOne(id);
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto) {
    if (updateEmployeeDto.email) {
      const existing = await this.employeeRepository.findByEmail(
        updateEmployeeDto.email,
      );
      if (existing && existing._id !== id) {
        throw new ConflictException(
          'Email is already in use by another employee',
        );
      }
    }

    const updated = await this.employeeRepository.update(id, updateEmployeeDto);
    if (!updated) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.employeeRepository.softDelete(id);
    if (!deleted) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return { message: 'Employee successfully deleted' };
  }

  async toggleStatus(id: string) {
    const toggled = await this.employeeRepository.toggleStatus(id);
    if (!toggled) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return toggled;
  }
}
