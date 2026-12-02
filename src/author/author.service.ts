import { Injectable } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto.js';

@Injectable()
export class AuthorService {
    remove(id: string) {
        throw new Error('Method not implemented.');
    }
    update(id: string, updateAuthorDto: CreateAuthorDto) {
        throw new Error('Method not implemented.');
    }
    findOne(id: string) {
        throw new Error('Method not implemented.');
    }
    create(createAuthorDto: CreateAuthorDto) {
        throw new Error('Method not implemented.');
    }
    findAll() {
        throw new Error('Method not implemented.');
    }
}
