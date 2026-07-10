import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { MentorsService } from './mentors.service';
import { CreateMentorDto } from './dto/create-mentor.dto';
import { FindMentorsDto } from './dto/find-mentors.dto';
import { FindAdminMentorsDto } from './dto/find-admin-mentors.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('mentors')
export class MentorsController {
  constructor(private readonly mentorsService: MentorsService) {}

  @Post()
  create(@Body() dto: CreateMentorDto) {
    return this.mentorsService.create(dto);
  }

  @Get()
  findPublic(@Query() query: FindMentorsDto) {
    return this.mentorsService.findPublic(query);
  }

  @UseGuards(JwtAuthGuard)
  @Get('admin')
  findAllForAdmin(@Query() query: FindAdminMentorsDto) {
    return this.mentorsService.findAllForAdmin(query);
  }

  @UseGuards(JwtAuthGuard)
  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.mentorsService.findOneOrThrow(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/validate')
  validate(@Param('id') id: string) {
    return this.mentorsService.validate(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/reject')
  reject(@Param('id') id: string) {
    return this.mentorsService.reject(id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mentorsService.remove(id);
  }
}
