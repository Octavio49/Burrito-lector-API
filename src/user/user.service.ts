import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { UpdateUserDto } from "./dto/update-user.dto";
import { Role } from "src/enum/role";

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private repoUser:Repository<User>){
  }

  async findAll() : Promise<User[]>{
    return this.repoUser.find();
  }

  async findOne(id: number, userId: number, role: Role) : Promise<User | null> {
    const user = await this.repoUser.findOneBy({ id: id });
    if (!user) throw new NotFoundException('User not found');
    if (userId !== id && role !== Role.ADMIN) throw new ForbiddenException('You can only view your own data');
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto, userId: number, role: Role) : Promise<User | null>{
    const user = await this.repoUser.findOneBy({ id: id });
    if (!user) throw new NotFoundException('User not found');
    if (userId !== id && role !== Role.ADMIN) throw new ForbiddenException('You can only update your data');
    await this.repoUser.update(id, updateUserDto);
    return this.findOne(id, userId, role);
  }

  async makeAdmin(id: number): Promise<void> {
    const user = await this.repoUser.findOneBy({ id: id });
    if (!user) throw new NotFoundException('User not found');
    await this.repoUser.update(id, { role: Role.ADMIN });
  }

  async makeEditor(id:number) : Promise<void>{ 
    const user = await this.repoUser.findOneBy({ id: id });
    if (!user) throw new NotFoundException('User not found');
    await this.repoUser.update(id, { role: Role.EDITOR });
  }

  async remove(id: number, userId: number, role: Role) : Promise<void> {
    const user = await this.repoUser.findOneBy({ id: id });
    if (!user) throw new NotFoundException('User not found');
    if (userId !== id && role !== Role.ADMIN) throw new ForbiddenException('You can only delete your own account');
    await this.repoUser.delete(id);
  }
}