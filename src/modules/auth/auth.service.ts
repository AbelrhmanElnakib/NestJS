import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { CustomerRepository } from '../../models/customer/customer.repository';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { Types } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(
    private readonly customerRepository: CustomerRepository,
    private readonly jwtService: JwtService,
  ) {}
  async register(registerDto: RegisterDto) {
    const customerExist = await this.customerRepository.getOne({
      email: registerDto.email,
    });
    if (customerExist) {
      throw new ConflictException('user already exist');
    }
    return await this.customerRepository.create(registerDto);
  }

  async login(loginDto: LoginDto) {
    const customer = await this.customerRepository.getOne({
      email: loginDto.email,
    });
    if (!customer) throw new NotFoundException('user not found ');
    const accessToken = this.jwtService.sign({
      sub: customer._id,
      role: customer['role'],
    });
    const refreshToken = this.jwtService.sign(
      {
        sub: customer._id,
        role: customer['role'],
      },
      { expiresIn: '7d' },
    );
    return { accessToken, refreshToken };
  }

  async getProfile(userId: Types.ObjectId) {
    return await this.customerRepository.getOne({ _id: userId });
  }
}