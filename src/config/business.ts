export interface BusinessConfig {
  brandName: string;
  domain: string;
  legalEntityName: string;
  ownerOrPrincipalName: string;
  cityCountryLocation: string;
  registeredAddress: string;
  governingLawJurisdiction: string;
  supportEmail: string;
  intakeRoutingNote: string;
  phoneNumber: string;
  whatsAppUrl: string;
  trustpilotUrl: string;
  startingPrice: string;
  auditTurnaround: string;
  guideAuthorName: string;
  guideAuthorRole: string;
  guideReviewerName: string;
  lastUpdatedIso: string;
  lastUpdatedDisplay: string;
  copyrightYear: string;
  portfolioExamplesConfirmedByOwner: boolean;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'PostWipe',
  domain: 'https://postwipe.com',
  legalEntityName: 'PostWipe',
  ownerOrPrincipalName: 'Dhia Dabbebi',
  cityCountryLocation: 'Tunis, Tunisia',
  registeredAddress: 'Tunis, Tunisia',
  governingLawJurisdiction: 'Tunisia',
  supportEmail: 'support@postwipe.com',
  intakeRoutingNote:
    'Audit and call requests route via Web3Forms/FormSubmit to xboxdhia089@gmail.com; direct inquiries are also answered via support@postwipe.com and WhatsApp.',
  phoneNumber: '',
  whatsAppUrl: 'https://wa.me/21695022973',
  trustpilotUrl: 'https://www.trustpilot.com/review/postwipe.com',
  startingPrice: 'From $300',
  auditTurnaround: 'usually within 24 hours',
  guideAuthorName: 'Dhia Dabbebi',
  guideAuthorRole: 'PostWipe Research & Policy Documentation',
  guideReviewerName: '',
  lastUpdatedIso: '2026-12-05',
  lastUpdatedDisplay: 'December 5, 2026',
  copyrightYear: '2026',
  portfolioExamplesConfirmedByOwner: true,
};
