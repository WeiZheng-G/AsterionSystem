SELECT id, project_name
FROM projects
WHERE user_id = :userId
ORDER BY id DESC;