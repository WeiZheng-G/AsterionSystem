SELECT id, user_id, file_name, size, storage_path
FROM resources
WHERE id = :id
AND user_id = :userId;