import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAuditDto } from './dto/create-audit.dto';
import { UpdateAuditDto } from './dto/update-audit.dto';
import { Audit } from './entities/audit.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(Audit)
    private readonly auditRepository: Repository<Audit>,
  ) {}

  // POST /audit
  async create(createAuditDto: CreateAuditDto): Promise<Audit> {
    
    const audit = this.auditRepository.create(createAuditDto);
    return this.auditRepository.save(audit);
  }

  // GET /audit
  findAll(): Promise<Audit[]> {
    return this.auditRepository.find();
  }

  // GET /audit/:id
  async findOne(id: string): Promise<Audit> {
    const audit = await this.auditRepository.findOne({ where: { id } });

    if (!audit) {
      
      throw new NotFoundException(`Audit with ID "${id}" not found`);
    }

    return audit;
  }

  
  async update(id: string, updateAuditDto: UpdateAuditDto): Promise<Audit> {
    
    const audit = await this.auditRepository.preload({
      
      id: id, 
      ...updateAuditDto,
    });

    if (!audit) {
      throw new NotFoundException(`Audit with ID "${id}" not found for update`);
    }

    return this.auditRepository.save(audit);
  }


  async remove(id: string): Promise<{ deleted: boolean; message?: string }> {
    
    const result = await this.auditRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Audit with ID "${id}" not found for deletion`);
    }

    return { deleted: true };
  }
}