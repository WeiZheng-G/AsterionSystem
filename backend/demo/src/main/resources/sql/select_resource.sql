SELECT id, file_name, size
FROM resources
WHERE user_id = :userId
ORDER BY id DESC;