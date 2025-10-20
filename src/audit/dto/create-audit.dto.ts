import { IsString, IsNumber, IsBoolean, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateAuditDto {
  
  @IsUUID()
  @IsNotEmpty()
  employeeId: string; 
  
  @IsUUID()
  @IsNotEmpty()
  companyId: string; 
  
  @IsString()
  @IsNotEmpty()
  category: string; 
  
  @IsString()
  @IsNotEmpty()
  document: string; 
  
  @IsString()
  @IsNotEmpty()
  description: string; 
  
  @IsBoolean()
  @IsNotEmpty()
  required: boolean; 
  
  @IsString()
  @IsNotEmpty()
  frequency: string; 

  @IsNumber()
  @IsNotEmpty()
  expirationPeriod: number; 

  @IsOptional()
  @IsString()

  notes: string; 
}