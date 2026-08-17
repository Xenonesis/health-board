export interface CountryInfo {
  code: string // ISO 2-letter
  name: string
  dialCode: string
  flag: string
  popular?: boolean
}

export const COUNTRIES: CountryInfo[] = [
  // Top patient origin countries for India Medical Tourism
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩', popular: true },
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳', popular: true },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬', popular: true },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪', popular: true },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪', popular: true },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦', popular: true },
  { code: 'OM', name: 'Oman', dialCode: '+968', flag: '🇴🇲', popular: true },
  { code: 'IQ', name: 'Iraq', dialCode: '+964', flag: '🇮🇶', popular: true },
  { code: 'AF', name: 'Afghanistan', dialCode: '+93', flag: '🇦🇫', popular: true },
  { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵', popular: true },
  { code: 'UZ', name: 'Uzbekistan', dialCode: '+998', flag: '🇺🇿', popular: true },
  { code: 'TZ', name: 'Tanzania', dialCode: '+255', flag: '🇹🇿', popular: true },
  { code: 'ET', name: 'Ethiopia', dialCode: '+251', flag: '🇪🇹', popular: true },
  { code: 'UG', name: 'Uganda', dialCode: '+256', flag: '🇺🇬', popular: true },
  { code: 'ZM', name: 'Zambia', dialCode: '+260', flag: '🇿🇲', popular: true },
  { code: 'ZW', name: 'Zimbabwe', dialCode: '+263', flag: '🇿🇼', popular: true },
  { code: 'GH', name: 'Ghana', dialCode: '+233', flag: '🇬🇭', popular: true },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰', popular: true },
  { code: 'MM', name: 'Myanmar', dialCode: '+95', flag: '🇲🇲', popular: true },
  { code: 'MV', name: 'Maldives', dialCode: '+960', flag: '🇲🇻', popular: true },
  { code: 'YE', name: 'Yemen', dialCode: '+967', flag: '🇾🇪', popular: true },
  { code: 'SD', name: 'Sudan', dialCode: '+249', flag: '🇸🇩', popular: true },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧', popular: true },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸', popular: true },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦', popular: true },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺', popular: true },

  // Complete alphabetical country roster
  { code: 'AL', name: 'Albania', dialCode: '+355', flag: '🇦🇱' },
  { code: 'DZ', name: 'Algeria', dialCode: '+213', flag: '🇩🇿' },
  { code: 'AD', name: 'Andorra', dialCode: '+376', flag: '🇦🇩' },
  { code: 'AO', name: 'Angola', dialCode: '+244', flag: '🇦🇴' },
  { code: 'AR', name: 'Argentina', dialCode: '+54', flag: '🇦🇷' },
  { code: 'AM', name: 'Armenia', dialCode: '+374', flag: '🇦🇲' },
  { code: 'AT', name: 'Austria', dialCode: '+43', flag: '🇦🇹' },
  { code: 'AZ', name: 'Azerbaijan', dialCode: '+994', flag: '🇦🇿' },
  { code: 'BH', name: 'Bahrain', dialCode: '+973', flag: '🇧🇭' },
  { code: 'BY', name: 'Belarus', dialCode: '+375', flag: '🇧🇾' },
  { code: 'BE', name: 'Belgium', dialCode: '+32', flag: '🇧🇪' },
  { code: 'BZ', name: 'Belize', dialCode: '+501', flag: '🇧🇿' },
  { code: 'BJ', name: 'Benin', dialCode: '+229', flag: '🇧🇯' },
  { code: 'BT', name: 'Bhutan', dialCode: '+975', flag: '🇧🇹' },
  { code: 'BO', name: 'Bolivia', dialCode: '+591', flag: '🇧🇴' },
  { code: 'BA', name: 'Bosnia and Herzegovina', dialCode: '+387', flag: '🇧🇦' },
  { code: 'BW', name: 'Botswana', dialCode: '+267', flag: '🇧🇼' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { code: 'BN', name: 'Brunei', dialCode: '+673', flag: '🇧🇳' },
  { code: 'BG', name: 'Bulgaria', dialCode: '+359', flag: '🇧🇬' },
  { code: 'BF', name: 'Burkina Faso', dialCode: '+226', flag: '🇧🇫' },
  { code: 'BI', name: 'Burundi', dialCode: '+257', flag: '🇧🇮' },
  { code: 'KH', name: 'Cambodia', dialCode: '+855', flag: '🇰🇭' },
  { code: 'CM', name: 'Cameroon', dialCode: '+237', flag: '🇨🇲' },
  { code: 'CL', name: 'Chile', dialCode: '+56', flag: '🇨🇱' },
  { code: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳' },
  { code: 'CO', name: 'Colombia', dialCode: '+57', flag: '🇨🇴' },
  { code: 'CR', name: 'Costa Rica', dialCode: '+506', flag: '🇨🇷' },
  { code: 'HR', name: 'Croatia', dialCode: '+385', flag: '🇭🇷' },
  { code: 'CY', name: 'Cyprus', dialCode: '+357', flag: '🇨🇾' },
  { code: 'CZ', name: 'Czech Republic', dialCode: '+420', flag: '🇨🇿' },
  { code: 'CD', name: 'DR Congo', dialCode: '+243', flag: '🇨🇩' },
  { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰' },
  { code: 'DJ', name: 'Djibouti', dialCode: '+253', flag: '🇩🇯' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
  { code: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'GE', name: 'Georgia', dialCode: '+995', flag: '🇬🇪' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'GR', name: 'Greece', dialCode: '+30', flag: '🇬🇷' },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
  { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
  { code: 'IL', name: 'Israel', dialCode: '+972', flag: '🇮🇱' },
  { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { code: 'JO', name: 'Jordan', dialCode: '+962', flag: 'JO' },
  { code: 'KZ', name: 'Kazakhstan', dialCode: '+7', flag: '🇰🇿' },
  { code: 'KW', name: 'Kuwait', dialCode: '+965', flag: '🇰🇼' },
  { code: 'KG', name: 'Kyrgyzstan', dialCode: '+996', flag: '🇰🇬' },
  { code: 'LB', name: 'Lebanon', dialCode: '+961', flag: '🇱🇧' },
  { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
  { code: 'MU', name: 'Mauritius', dialCode: '+230', flag: '🇲🇺' },
  { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
  { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
  { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴' },
  { code: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰' },
  { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
  { code: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱' },
  { code: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹' },
  { code: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦' },
  { code: 'RO', name: 'Romania', dialCode: '+40', flag: '🇷🇴' },
  { code: 'RU', name: 'Russia', dialCode: '+7', flag: '🇷🇺' },
  { code: 'RW', name: 'Rwanda', dialCode: '+250', flag: '🇷🇼' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
  { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
  { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
  { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
  { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
]

export const DEFAULT_COUNTRY = COUNTRIES[0] // Bangladesh as top default

export function findCountryByNameOrCode(query: string): CountryInfo | undefined {
  if (!query) return undefined
  const q = query.toLowerCase().trim()
  return COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.code.toLowerCase() === q ||
      c.dialCode.toLowerCase() === q
  )
}
