import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateCategoryDto } from 'src/category/dto/update-category.dto';
import { response } from 'express';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Res() response,@Body() createUserDto: CreateUserDto) {
        try {
          const user=await this.userService.create(createUserDto)
          return response.status(HttpStatus.ACCEPTED).join(user)
          
        } catch (error) {
          return response.status(HttpStatus.BAD_REQUEST).join('error')
        }
  }

  @Get()
 async findAll(@Res() response) {
    try {
      const user=await this.userService.findAll()
      return response.status(HttpStatus.ACCEPTED).join(user)
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).join("error")
    }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const user=await this.userService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).join(user)
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).join("error")
    }
  }

  @Get(':email')
  async findByEmail(@Res() response,@Param('email') email: string) {
    try {
      const user=await this.userService.findByEmail(email)
      return response.status(HttpStatus.ACCEPTED).join(user)
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).join("error")
    }
  }
  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    try {
      const user=await this.userService.update(id,updateUserDto)
      return response.status(HttpStatus.ACCEPTED).join(user)
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).join("error")
    }
  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const user=await this.userService.remove(id)
      return response.status(HttpStatus.ACCEPTED).join(user)
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).join("error")
    }
  }

  @Get("verify/:code")
  async verifyCode(@Param("code") code:string,@Res() response)
  {
    return this.userService.VerificationCode(code,response)
  }


}
