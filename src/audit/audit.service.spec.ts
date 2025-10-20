import { Test, TestingModule } from '@nestjs/testing';
import { AuditService } from './audit.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Audit } from './entities/audit.entity';
import { CreateAuditDto } from './dto/create-audit.dto';
import { NotFoundException } from '@nestjs/common';

const mockAuditRepository = {
  create: jest.fn(dto => dto),
  save: jest.fn(entity => Promise.resolve(entity)),
  find: jest.fn(() => Promise.resolve([])),
  findOne: jest.fn(() => Promise.resolve(null)),
  preload: jest.fn(entity => Promise.resolve(entity)),
  delete: jest.fn(() => Promise.resolve({ affected: 1 })),
};

describe('AuditService', () => {
  let service: AuditService;
  let repository: Repository<Audit>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuditService,
        {
          provide: getRepositoryToken(Audit),
          useValue: mockAuditRepository,
        },
      ],
    }).compile();

    service = module.get<AuditService>(AuditService);
    repository = module.get<Repository<Audit>>(getRepositoryToken(Audit));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call repository.save when creating an audit', async () => {
    
  
    const createDto: CreateAuditDto = {
      employeeId: '848074d0-437e-402a-941f-a5e2d6344795', 
      companyId: '6a96417d-78c6-4d2d-8b01-9257d07945d8',   
      category: 'Segurança', 
      document: 'NR-10',     
      description: 'Verificação da NR-10', 
      required: true,        
      frequency: 'Mensal',   
      expirationPeriod: 30,  
      notes: 'Teste de observação', 
    };

    
    const expectedResult: Audit = {
      id: '550e8400-e29b-41d4-a716-446655440000', 
      ...createDto,
      notes: createDto.notes || null, 
    };

    (mockAuditRepository.create as jest.Mock).mockReturnValue(expectedResult);
    (mockAuditRepository.save as jest.Mock).mockResolvedValue(expectedResult);

    const result = await service.create(createDto);

    expect(mockAuditRepository.create).toHaveBeenCalledWith(createDto);
    expect(mockAuditRepository.save).toHaveBeenCalledWith(expectedResult);
    expect(result).toEqual(expectedResult);
  });

  it('should return an array of audits', async () => {
    
    const expectedAudits: Audit[] = [{
        id: '11111111-e29b-41d4-a716-446655440000', 
        employeeId: '22222222-e29b-41d4-a716-446655440000', 
        companyId: '33333333-e29b-41d4-a716-446655440000',   
        category: 'C1',
        document: 'D1',
        description: 'Desc1',
        required: true,
        frequency: 'M',
        expirationPeriod: 10,
        notes: null 
    }];

    (mockAuditRepository.find as jest.Mock).mockResolvedValue(expectedAudits);

    const result = await service.findAll();

    expect(mockAuditRepository.find).toHaveBeenCalled();
    expect(result).toEqual(expectedAudits);
  });
});