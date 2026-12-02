import { describe, expect, it } from 'vitest';
import { SERVICE_AREA_ZIPS } from '@/config/site';
import { createMockServiceAreaService } from '@/services/serviceAreaService';
import { customerSchema } from '../schemas';
import { checkServiceArea, isServiceableZip } from './serviceArea';

const ZIPS = [
  '94568',
  '94582',
  '94583',
  '94566',
  '94588',
  '94526',
  '94506',
  '94507',
  '94595',
  '94596',
  '94597',
  '94598',
];

describe('service area ZIP check', () => {
  it('accepts exactly the 12 service-area ZIPs', () => {
    expect(Object.keys(SERVICE_AREA_ZIPS).sort()).toEqual([...ZIPS].sort());
    ZIPS.forEach((z) => expect(isServiceableZip(z)).toBe(true));
  });

  it('rejects other or malformed ZIPs', () => {
    ['90001', '94550', '9456', '945688', 'abcde', ''].forEach((z) =>
      expect(isServiceableZip(z)).toBe(false),
    );
  });

  it('returns the city', () => {
    expect(checkServiceArea(' 94507 ')).toEqual({ zip: '94507', serviceable: true, city: 'Alamo' });
    expect(checkServiceArea('90001')).toEqual({ zip: '90001', serviceable: false, city: null });
  });

  it('requires an in-area service address for every booking', () => {
    const base = {
      fullName: 'Jane',
      email: 'jane@example.com',
      phone: '(925) 555-0100',
      serviceType: 'mobile' as const,
      streetAddress: '1 Main St',
      city: 'Dublin',
      zipCode: '90001',
      vehicleMake: 'BMW',
      vehicleModel: 'M4',
      vehicleYear: '2024',
      vehicleColor: '',
      licensePlate: '7XYZ89',
    };
    const bad = customerSchema.safeParse(base);
    expect(bad.success).toBe(false);
    expect(bad.error?.issues.map((i) => i.path[0])).toEqual(['zipCode']);
    expect(customerSchema.safeParse({ ...base, zipCode: '94568' }).success).toBe(true);
    // Mobile only: an empty address is never accepted
    const empty = customerSchema.safeParse({ ...base, zipCode: '', city: '', streetAddress: '' });
    expect(empty.error?.issues.map((i) => i.path[0])).toEqual(['streetAddress', 'city', 'zipCode']);
    expect(customerSchema.safeParse({ ...base, serviceType: 'studio' }).success).toBe(false);
  });
});

describe('service-area check through the service layer', () => {
  it('returns the city for serviceable ZIPs and rejects others', async () => {
    const service = createMockServiceAreaService({ latencyMs: 0 });
    expect(await service.checkZip('94526')).toEqual({
      zip: '94526',
      serviceable: true,
      city: 'Danville',
    });
    expect(await service.checkZip('90001')).toMatchObject({ serviceable: false, city: null });
  });
});
