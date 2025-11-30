import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { ref } from 'process';
import { MailerService } from '@nestjs-modules/mailer';
import { Subject } from 'rxjs';

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private userSerivce: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private mailService:MailerService
  ) {}


  async ForgetLogin(email:string)
  {
    try {
      const user=await this.userSerivce.GetByEmail(email)
      if(!user)
      {
        throw new NotFoundException('error')
      }
      const newToken=await this.jwtService.sign({id:user._id},{
        secret:this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn:'5m'
      })
      await this.userSerivce.UpdateToken(user._id,newToken)
      const option={
        to:user.email,
        Subject:'forget password',
        template:'./forget-password',
        context:{
          token:newToken
        },
        html:`<h1>updater ur password </h1> <a href=http://localhost:3001/auth/reset/${newToken}>Click here</a>`

      }
      await this.mailService.sendMail(option)
      return {success:true,
        message:"you can change your password",
        "data":user
      }

    } catch (error) {
      return error
      
    }
  }

  async Reset(newToken:string,newPassword:string)
  {
    try {
      const VerificationCode=await this.jwtService.verify(newToken,{secret:this.configService.get<string>('JWT_ACCESS_SECRET')})
      if (!VerificationCode){
      throw new NotFoundException("erro")}
      const user=await this.userSerivce.findOne(VerificationCode.id)
      if(!user)
      {
      throw new NotFoundException("erro")
    }
      user.password=newPassword
      user.refreshToken=""
      await  user.save()
      return { sucess:true,
        message:"your password is correct",
        data:user
      }

    } catch (error) {
      return error
    }
  }


  async signIn(data: CreateAuthDto): Promise<any> {
    const user = await this.userSerivce.findByEmail(data.email);

    if (!user) {
      throw new BadRequestException("user doesn't exist");
    }

    const passwordMatches = await argon2.verify(user.password, data.password);
    if (!passwordMatches) {
      throw new BadRequestException('password is incorrect');
    }

    const tokens = await this.getToken(user._id, user.email);
    await this.updateRefreshToken(user._id, tokens.refreshToken);
    return {
      user ,
      tokens
    };
  }

  async logout(userId: string) {
    return this.userSerivce.update(userId, { refreshToken: undefined });
  }

  hashData(data: string) {
    return argon2.hash(data);
  }

  async updateRefreshToken(userId: any, refreshToken: string) {
    const hashedRefreshToken = await this.hashData(refreshToken);
    await this.userSerivce.update(userId, {
      refreshToken: hashedRefreshToken,
    });
  }
  //generation of token

  async getToken(userId: any, email: string): Promise<Tokens> {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: '15m',
        },
      ),
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: '7d',
        },
      ),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }
  async refreshTokens(userId:string ,refreshToken:string)
  {
    const user=await this.userSerivce.findOne(userId)
    if (!user || !user.refreshToken)
    {
      throw new ForbiddenException('access denied')
    }
    const refreshTokenMatches =await argon2.verify(
      user.refreshToken,
      refreshToken,
    )
    if (!refreshTokenMatches) 
    {
      throw new ForbiddenException("Access Denied")
    }
    const tokens=await this.getToken(user.id,user.email)
    await this.updateRefreshToken(user.id,tokens.refreshToken)
    return tokens
  }
}
