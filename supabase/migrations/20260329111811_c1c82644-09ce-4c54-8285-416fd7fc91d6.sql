
-- Add UPDATE policy for idea_versions (only owner can update)
CREATE POLICY "Users can update own idea versions"
ON public.idea_versions
FOR UPDATE
TO authenticated
USING (EXISTS (
  SELECT 1 FROM ideas
  WHERE ideas.id = idea_versions.idea_id
    AND ideas.user_id = auth.uid()
))
WITH CHECK (EXISTS (
  SELECT 1 FROM ideas
  WHERE ideas.id = idea_versions.idea_id
    AND ideas.user_id = auth.uid()
));

-- Add DELETE policy for idea_versions (only owner can delete)
CREATE POLICY "Users can delete own idea versions"
ON public.idea_versions
FOR DELETE
TO authenticated
USING (EXISTS (
  SELECT 1 FROM ideas
  WHERE ideas.id = idea_versions.idea_id
    AND ideas.user_id = auth.uid()
));
