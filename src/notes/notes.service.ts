import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNoteDto, UpdateNoteDto } from './dto/note.dto';
import { Note } from './entities/note.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private readonly notesRepository: Repository<Note>,
  ) {}

  create(ownerId: number, dto: CreateNoteDto) {
    const note = this.notesRepository.create({ ...dto, ownerId });

    return this.notesRepository.save(note);
  }

  findAllByOwner(ownerId: number) {
    return this.notesRepository.find({ where: { ownerId } });
  }

  async findOne(id: number) {
    const note = await this.notesRepository.findOne({ where: { id } });

    if (!note) {
      throw new NotFoundException('Nota nao encontrada');
    }

    return note;
  }

  async update(id: number, dto: UpdateNoteDto) {
    await this.findOne(id);
    await this.notesRepository.update(id, dto);

    return this.findOne(id);
  }

  async remove(id: number) {
    const note = await this.findOne(id);
    await this.notesRepository.remove(note);

    return { message: 'Nota removida com sucesso' };
  }
}
