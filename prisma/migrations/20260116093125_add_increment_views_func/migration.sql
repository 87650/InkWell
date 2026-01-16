-- Create a function to increment views that bypasses RLS
CREATE OR REPLACE FUNCTION increment_post_views(post_id TEXT)
RETURNS VOID AS $$
BEGIN
    UPDATE "Post"
    SET views = views + 1
    WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
