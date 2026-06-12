import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OwnershipGuard } from '../common/guards/ownership.guard';
import { CreateNoteDto, UpdateNoteDto } from './dto/note.dto';
import { NotesService } from './notes.service';

type AuthenticatedRequest = {
  user: {
    id: number;
  };
};

@Controller('notes')
@UseGuards(JwtAuthGuard) 
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  create(@Body() dto: CreateNoteDto, @Request() req: AuthenticatedRequest) {
    return this.notesService.create(req.user.id, dto);
  }

  @Get()
  findAll(@Request() req: AuthenticatedRequest) {
    return this.notesService.findAllByOwner(req.user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.notesService.findOne(+id);
  }
 
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateNoteDto) {
    return this.notesService.update(+id, dto);
  }

  @Get(':id')
  @UseGuards(OwnershipGuard) 
  findOneWithOwnera(@Param('id') id: string) {
    return this.notesService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(OwnershipGuard)
  updateWithOwner(@Param('id') id: string, @Body() dto: UpdateNoteDto) {
    return this.notesService.update(+id, dto);
  }

  @Delete(':id')
  @UseGuards(OwnershipGuard)
  remove(@Param('id') id: string) {
    return this.notesService.remove(+id);
  }
}
