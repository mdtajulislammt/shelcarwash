import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { getBusinessEmail, SITE, VEHICLE_DISCLAIMER } from '@/config/site';
import { PrivacyPage } from './PrivacyPage';
import { TermsPage } from './TermsPage';

describe('Legal pages & business contact', () => {
  it('hides the placeholder business email until a real email is configured', () => {
    expect(getBusinessEmail('[BUSINESS_EMAIL]')).toBeNull();
    expect(getBusinessEmail('')).toBeNull();
    expect(getBusinessEmail('hello@constantclean.org')).toBe('hello@constantclean.org');
  });

  it('renders the Disclaimer section on TermsPage and hides placeholder email', () => {
    render(<TermsPage />);
    expect(screen.getByRole('heading', { name: 'Disclaimer' })).toBeInTheDocument();
    expect(
      screen.getByText('Liability for Vehicle Electrical and Mechanical Issues'),
    ).toBeInTheDocument();
    expect(screen.getByText(/Our car wash uses a water pressure system/)).toBeInTheDocument();
    expect(VEHICLE_DISCLAIMER).toContain('Liability for Vehicle Electrical and Mechanical Issues:');
    expect(screen.queryByText(/\[BUSINESS_EMAIL\]/)).toBeNull();
    expect(screen.getByText(SITE.phone)).toBeInTheDocument();
  });

  it('hides placeholder email on PrivacyPage and shows phone', () => {
    render(<PrivacyPage />);
    expect(screen.queryByText(/\[BUSINESS_EMAIL\]/)).toBeNull();
    expect(screen.getByText(SITE.phone)).toBeInTheDocument();
  });
});

