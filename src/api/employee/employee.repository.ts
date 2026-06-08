import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from './schemas/employee.schema';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { EmployeeQueryDto } from './dto/employee-query.dto';

@Injectable()
export class EmployeeRepository {
  constructor(
    @InjectModel(Employee.name) private employeeModel: Model<EmployeeDocument>,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    const createdEmployee = new this.employeeModel(createEmployeeDto);
    return createdEmployee.save();
  }

  async findAll(queryDto: EmployeeQueryDto) {
    const { page = 1, limit = 10, search, department } = queryDto;
    const filter: any = { isDeleted: false };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (department) {
      filter.department = department;
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.employeeModel.find(filter).skip(skip).limit(limit).exec(),
      this.employeeModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<any> {
    return this.employeeModel
      .findOne({ _id: id, isDeleted: false } as any)
      .exec();
  }

  async findByEmail(email: string): Promise<any> {
    return this.employeeModel.findOne({ email, isDeleted: false }).exec();
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<any> {
    return this.employeeModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false } as any,
        updateEmployeeDto,
        { new: true },
      )
      .exec();
  }

  async softDelete(id: string): Promise<any> {
    return this.employeeModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false } as any,
        { isDeleted: true },
        { new: true },
      )
      .exec();
  }

  async toggleStatus(id: string): Promise<any> {
    const employee = await this.findOne(id);
    if (!employee) return null;

    return this.employeeModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false } as any,
        { isActive: !employee.isActive },
        { new: true },
      )
      .exec();
  }
}
