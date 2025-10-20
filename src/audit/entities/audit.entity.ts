import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
export enum ValidationStatus {
  PENDING = 'PENDING',        // Aguardando certificação
  APPROVED = 'APPROVED',      // Certificado aprovado
  REJECTED = 'REJECTED',      // Certificado rejeitado
  EXPIRED = 'EXPIRED',        // Certificado expirado
  NOT_APPLICABLE = 'NA',      // Não aplicável (se o item não for obrigatório)
}

@Entity('audit') 
export class Audit {
  
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  employeeId: string;
  
  @Column({ type: 'uuid' })
  companyId: string;
  
  @Column()
  category: string;
  
  @Column()
  document: string;
  
  @Column()
  description: string;
  
  @Column()
  required: boolean;
  
  @Column()
  frequency: string;

  @Column()
  expirationPeriod: number;

  @Column({ 
    type: 'enum', 
    enum: ValidationStatus, 
    default: ValidationStatus.PENDING 
  })
  validationStatus: ValidationStatus;

  @Column({ type: 'text', nullable: true }) 
  notes: string | null; 
}