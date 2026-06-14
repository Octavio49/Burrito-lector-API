import { Body, Controller, Post } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { CreateUserDto } from "src/user/dto/create-user.dto";
import { UserResponseDto } from "src/user/dto/user-response.dto";
import { LoginUserDto } from "src/user/dto/login-user.dto";


@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Create a new user'})
  @ApiBody({type:CreateUserDto})
  @ApiCreatedResponse({type:UserResponseDto, description:"created successfully"})
  @ApiBadRequestResponse({description:"Missing fields, password length less than 8, or invalid email format"})
  @ApiConflictResponse({description:"Duplicate email"})
  @Post('/register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @ApiOperation({ summary: 'Login a user'})
  @ApiBody({type:LoginUserDto})
  @ApiOkResponse({description:"Login successful", 
    schema:{example: { access_token: "Hsyia^8$" }}
  })
  @ApiNotFoundResponse({description:"This user doesn't exist"})
  @ApiUnauthorizedResponse({description:"Incorrect password"})
  @ApiBadRequestResponse({description:"Missing fields or incorrect password"})
  @Post('/login')
  login(@Body() loginUserDto:LoginUserDto) {
    return this.authService.login(loginUserDto);
  }
}
