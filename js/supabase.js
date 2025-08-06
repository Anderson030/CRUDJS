/* -------------- supabase.js -------------- */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const supabase = createClient(
  'https://rugonediyenyqvcbdaop.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1Z29uZWRpeWVueXF2Y2JkYW9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0ODEwNDQsImV4cCI6MjA3MDA1NzA0NH0.3a6QPWZjo5HBRgzINdQd5X4zVyphKNBuE4EJDZ3D0wo'
);
