import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import { InjectRepository } from "@nestjs/typeorm"
import { CreateUserDto } from "src/user/dto/create-user.dto"
import { User } from "src/user/entities/user.entity"
import { Repository } from "typeorm"
import * as bcrypt from 'bcrypt';
import { Role } from "src/enum/role"
import { LoginUserDto } from "src/user/dto/login-user.dto"

@Injectable()
export class AuthService {

  constructor(@InjectRepository(User) private userRepo: Repository<User>, private jwtService: JwtService){
  }

  async create(createUserDto: CreateUserDto) : Promise<User> {
    const salt =10
    const {email, password} = createUserDto

    const emailExist = await this.userRepo.findOneBy({email})
    if(emailExist){
      const error={
            'statusCode':409,
            'error': 'conflict',
            'message': ["This email already exist"]
        }
        throw new ConflictException(error)
    }

    const hashPassword = await bcrypt.hash(password, salt)
    const user = this.userRepo.create({
    ...createUserDto,
    password: hashPassword,
    role: Role.ADMIN
    });
    return this.userRepo.save(user)
  }

  async login(loginUserDto:LoginUserDto) : Promise<{token:string}>{
    const {email, password} = loginUserDto
    const emailExist = await this.userRepo.findOneBy({email})
    if(!emailExist){
      const error={
            'statusCode': 404,
            'error': 'conflict',
            'message': ["email doesn't exists"]
        }
        throw new NotFoundException(error)
    }

    const matchPassword = await bcrypt.compare(password, emailExist.password)
    if(!matchPassword){
      const error = {
        'statusCode': 401,
        'error': 'conflict',
        'message': ["Incorrect password"]
      }
      throw new UnauthorizedException(error)
    }

    const payload = {
      id : emailExist.id,
      name: emailExist.name,
      email : emailExist.email,
      role : emailExist.role
    }
    console.log('payload:', payload)
    const token = await this.jwtService.signAsync(payload)
    return {token};
  }

}
