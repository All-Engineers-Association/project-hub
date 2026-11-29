import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { CurrentUser, JwtAuthGuard, Roles, RolesGuard, type AuthenticatedUser } from '../auth/index.js';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { UpdateMemberDto } from './dto/update-member.dto.js';
import { UpdateOwnMemberDto } from './dto/update-own-member.dto.js';
import { MembersService } from './members.service.js';

@Controller('members')
export class MembersController {
    constructor(private readonly membersService: MembersService) {}

    @Get()
    findAllPublic() {
        return this.membersService.findAllPublic();
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    findOwn(@CurrentUser() user: AuthenticatedUser) {
        return this.membersService.findByUserId(user.id);
    }

    @Patch('me')
    @UseGuards(JwtAuthGuard)
    updateOwn(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateOwnMemberDto) {
        return this.membersService.updateOwn(user.id, dto);
    }

    @Get(':id')
    findOnePublic(@Param('id', ParseUUIDPipe) id: string) {
        return this.membersService.findOnePublic(id);
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    create(@Body() dto: CreateMemberDto) {
        return this.membersService.create(dto);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateMemberDto) {
        return this.membersService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.membersService.remove(id);
    }
}
