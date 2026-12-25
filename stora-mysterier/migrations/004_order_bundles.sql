-- Spelpaket: en order kan omfatta 2 eller 3 fall med en spelkod per fall.
-- case_ids_json: JSON-lista med fallens id i köpordning (NULL för vanliga enstaka köp).
-- codes_json:    JSON-lista [{ "caseId": ..., "code": ... }] med alla genererade koder (NULL för enstaka köp).
-- orders.case_id och orders.code behålls och pekar på första fallet/koden, så äldre kod fungerar oförändrat.
-- Befintliga rader får NULL i båda kolumnerna och påverkas inte.
alter table orders add column case_ids_json text;
alter table orders add column codes_json text;
