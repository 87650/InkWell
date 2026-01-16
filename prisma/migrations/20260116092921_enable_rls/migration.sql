-- Enable RLS on Post table
ALTER TABLE "Post" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Post" FORCE ROW LEVEL SECURITY;

-- Policy for SELECT: Published posts are visible to everyone, unpublished only to author or admin
CREATE POLICY select_post_policy ON "Post"
    FOR SELECT
    USING (
        "published" = true 
        OR "authorId" = current_setting('app.current_user_id', true)
        OR current_setting('app.current_user_role', true) = 'ADMIN'
    );

-- Policy for INSERT: Users can only insert posts where they are the author, or if they are admin
CREATE POLICY insert_post_policy ON "Post"
    FOR INSERT
    WITH CHECK (
        "authorId" = current_setting('app.current_user_id', true)
        OR current_setting('app.current_user_role', true) = 'ADMIN'
    );

-- Policy for UPDATE: Users can only update their own posts, or if they are admin
CREATE POLICY update_post_policy ON "Post"
    FOR UPDATE
    USING (
        "authorId" = current_setting('app.current_user_id', true)
        OR current_setting('app.current_user_role', true) = 'ADMIN'
    )
    WITH CHECK (
        "authorId" = current_setting('app.current_user_id', true)
        OR current_setting('app.current_user_role', true) = 'ADMIN'
    );

-- Policy for DELETE: Users can only delete their own posts, or if they are admin
CREATE POLICY delete_post_policy ON "Post"
    FOR DELETE
    USING (
        "authorId" = current_setting('app.current_user_id', true)
        OR current_setting('app.current_user_role', true) = 'ADMIN'
    );

-- Enable RLS on Tag table (optional, but good for consistency)
ALTER TABLE "Tag" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Tag" FORCE ROW LEVEL SECURITY;

-- Anyone can see tags
CREATE POLICY select_tag_policy ON "Tag" FOR SELECT USING (true);

-- Only admins can modify tags
CREATE POLICY admin_tag_policy ON "Tag"
    FOR ALL
    USING (current_setting('app.current_user_role', true) = 'ADMIN')
    WITH CHECK (current_setting('app.current_user_role', true) = 'ADMIN');
