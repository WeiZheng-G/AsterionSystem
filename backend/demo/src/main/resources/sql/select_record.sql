SELECT id, records_name
FROM records
WHERE user_id = :userId
ORDER BY id DESC;