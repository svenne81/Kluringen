-- 90 dagars giltighet för spelstart på betalda spelkoder.
-- Egen kolumn eftersom case_codes.expires_at redan används för rummets 7-dagarsgräns efter start.
-- Befintliga rader behåller NULL = ingen startgräns (äldre koder påverkas inte).
alter table case_codes add column start_expires_at text;
