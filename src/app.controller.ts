import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users/users.service';

@Controller()
export class AppController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users')
  getUsers(): string[] {
    let a: number | string = 10;
    console.log('Run here!');
    console.log('check me!');
    a = 'hello world';
    return this.usersService.findALl(a);
  }
}
