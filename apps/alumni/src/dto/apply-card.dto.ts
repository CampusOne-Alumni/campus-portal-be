import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsBoolean,
} from 'class-validator';

export class ApplyCardDto {
  @IsString()
  @IsNotEmpty()
  actor_uuid: string;

  @IsString()
  @IsNotEmpty()
  tenant_id: string;

  @IsString()
  @IsNotEmpty()
  reason: string;

  @IsString()
  @IsNotEmpty()
  applicationType: 'new' | 'replacement';

  @IsString()
  @IsNotEmpty()
  deliveryMethod: 'pickup' | 'delivery';

  @IsString()
  @IsOptional()
  idPhotoFileName?: string;

  @IsBoolean()
  @IsNotEmpty()
  consentAccepted: boolean;
}
