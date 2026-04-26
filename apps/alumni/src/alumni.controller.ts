import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Patch,
} from '@nestjs/common';
import { AlumniService } from './alumni.service';
import { RegisterAlumniDto } from './dto/register-alumni.dto';
import { RequestRecordDto } from './dto/request-record.dto';
import { AlumniManifest } from './alumni.manifest';

@Controller('alumni')
export class AlumniController {
  constructor(private readonly alumniService: AlumniService) {}

  /**
   * GET /api/v1/alumni/health
   * Required by architecture plan §3.1 — all services must expose a healthEndpoint.
   */
  @Get('health')
  health(): { status: string; service: string; version: string } {
    return {
      status: 'ok',
      service: AlumniManifest.id,
      version: AlumniManifest.version,
    };
  }

  /**
   * POST /api/v1/alumni/register
   * Registers an alumnus.
   * - is_legacy_registration = false → standard internal path (student ID lookup)
   * - is_legacy_registration = true → legacy path (proof reference, manual verification)
   *
   * Event fired: alumni.registration.submitted.v1
   */
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: RegisterAlumniDto) {
    return this.alumniService.registerAlumni(dto);
  }

  /**
   * GET /api/v1/alumni/profile/:actor_uuid
   * Returns the most recent registration log entry for the given alumnus.
   */
  @Get('profile/:actor_uuid')
  async getProfile(@Param('actor_uuid') actor_uuid: string) {
    return this.alumniService.getAlumniProfile(actor_uuid);
  }

  /**
   * POST /api/v1/alumni/records/request
   * Submits a document request (TOR, Diploma, Good Moral, Certificate).
   * Fee is auto-calculated server-side; payment starts as PENDING.
   *
   * Event fired: alumni.record.requested.v1
   */
  @Post('records/request')
  @HttpCode(HttpStatus.CREATED)
  async requestRecord(@Body() dto: RequestRecordDto) {
    return this.alumniService.requestRecord(dto);
  }

  /**
   * GET /api/v1/alumni/records/:actor_uuid
   * Returns all document requests for an alumnus, ordered newest first.
   */
  @Get('records/:actor_uuid')
  async getRecords(@Param('actor_uuid') actor_uuid: string) {
    return this.alumniService.getRecordRequests(actor_uuid);
  }

  /**
   * POST /api/v1/alumni/cards/apply
   */
  @Post('cards/apply')
  @HttpCode(HttpStatus.CREATED)
  async applyCard(@Body() dto: any) {
    return this.alumniService.applyCard(dto);
  }

  /**
   * PATCH /api/v1/alumni/profile/:actor_uuid
   */
  @Patch('profile/:actor_uuid')
  async updateProfile(
    @Param('actor_uuid') actor_uuid: string,
    @Body() dto: any,
  ) {
    return this.alumniService.updateProfile(actor_uuid, dto);
  }

  // ─── Admin Endpoints ──────────────────────────────────────────────────────

  @Get('admin/registrations')
  async listRegistrations() {
    return this.alumniService.listRegistrations();
  }

  @Get('admin/accounts')
  async listAccounts() {
    return this.alumniService.listAccounts();
  }

  @Patch('admin/accounts/:id/approve')
  async approveAccount(@Param('id') id: string) {
    return this.alumniService.approveAccount(id);
  }
}
