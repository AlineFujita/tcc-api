import {
  CanActivate, ExecutionContext, ForbiddenException, Injectable,
} from '@nestjs/common';
import { NotesService } from '../../notes/notes.service';

type RequestWithUserAndParams = {
  params: {
    id: string;
  };
  user?: {
    id?: number | string;
  };
};

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(private readonly notesService: NotesService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<RequestWithUserAndParams>();
    const noteId = Number(request.params.id);
    const userId = Number(request.user?.id);

    if (Number.isNaN(noteId) || Number.isNaN(userId)) {
      throw new ForbiddenException('Acesso negado');
    }

    const note = await this.notesService.findOne(noteId);

    if (note.ownerId !== userId) {
      throw new ForbiddenException(
        'Acesso negado: recurso pertence a outro usuario',
      );
    }

    return true; 
  }
}
