SELECT id, assign_name
FROM assignments
WHERE user_id = :userId
ORDER BY id DESC;