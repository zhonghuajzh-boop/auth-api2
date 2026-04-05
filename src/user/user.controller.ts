import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import * as bcrypt from 'bcryptjs';

@Controller('users')
export class UserController {
  constructor(private usersService: UserService) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    const hash = await bcrypt.hash(dto.password, 10);
    return this.usersService.create(dto.email, hash);
  }
}
