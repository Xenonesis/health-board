/**
 * Ratings and review counts come from the PatientReview / doctor / hospital
 * tables, not from a Mediserve audit. Every surface that shows them states the
 * source so a patient never reads the number as a verified outcome.
 */
export const PATIENT_FEEDBACK_NOTE = 'Based on online available patient feedbacks'
