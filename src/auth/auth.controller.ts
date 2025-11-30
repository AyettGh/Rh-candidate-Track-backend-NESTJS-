import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards, Res, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { AccessTokenGuard } from 'src/common/guards/AccessTokenGuard.guard';
import { RefreshTokenGuard } from 'src/common/guards/RefreshTokenGuard.guard';
import { response } from 'express';



@Controller('auth')
export class AuthController {
  
  constructor(private readonly authService: AuthService) {}

    @Post('signin')
    login(@Body() data:CreateAuthDto):Promise<any>
    {
      return this.authService.signIn(data)
    } 
    @UseGuards(AccessTokenGuard)
    @Get('logout')
    logout(@Req() req:any)
    {
       this.authService.logout(req.user['sub']);
    }
    @UseGuards(RefreshTokenGuard)
    @Get('refresh')
    refreshTokens(@Req() req:any): Promise<any>
    {
      //sub eli bch njibou menha el token
      const userId=req.user['sub']
      const refreshToken=req.user['refreshToken']
      return this.authService.refreshTokens(userId,refreshToken)

    }

    @Post('/forgetPassword')
    async forgetPassword(@Res() response,@Body() CreateAuthDto:CreateAuthDto)
    {
      try {
        const update=await this.authService.ForgetLogin(CreateAuthDto.email)
        return response.status(HttpStatus.OK).json(update)
        
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({
          message:"error"+error
        })
        
      }
    }
    @Post('reset/:token')
    async resetPassword(@Res() response,@Param('token') newToken:string,@Body("newPassword") newPassword:string )
    {
      try {
        const resetPass=await this.authService.Reset(newToken,newPassword)
        return response.status(HttpStatus.OK).json(resetPass)
        
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({
          message:"error"+error})
      }
    }


}
