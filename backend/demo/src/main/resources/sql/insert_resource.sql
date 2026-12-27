INSERT INTO resources (user_id, file_name, size, storage_path)
VALUES (:userId, :fileName, :size, :storagePath)
RETURNING id;